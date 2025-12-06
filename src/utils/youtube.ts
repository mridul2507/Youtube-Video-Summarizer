// API Configuration
// Replace these with your actual API keys
const YOUTUBE_API_KEY =
  "AIzaSyAmHDbOvKEeFeHfJFlBOEaeRYqCxq0RigA";
const GEMINI_API_KEY =
  "AIzaSyBnU5EYtpz1mbPBoCkhbagVOfp2TWubnpI";

// Extract video ID from YouTube URL
export function getVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/,
    /youtube\.com\/v\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

// Fetch video metadata from YouTube Data API
export async function fetchVideoMetadata(videoId: string) {
  // Check if API key is configured
  if (YOUTUBE_API_KEY === "YOUR_YOUTUBE_API_KEY_HERE") {
    // Return mock data for demonstration
    return getMockVideoMetadata(videoId);
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&key=${YOUTUBE_API_KEY}&part=snippet,contentDetails`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch video metadata");
    }

    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      throw new Error("Video not found");
    }

    const video = data.items[0];
    const duration = parseDuration(
      video.contentDetails.duration,
    );

    return {
      title: video.snippet.title,
      channelTitle: video.snippet.channelTitle,
      thumbnail: video.snippet.thumbnails.medium.url,
      duration,
      publishedAt: video.snippet.publishedAt,
      description: video.snippet.description, // Added description for fallback summary
    };
  } catch (error) {
    console.error("Error fetching video metadata:", error);
    throw new Error(
      "Failed to fetch video information. Please check your YouTube API key.",
    );
  }
}

// Parse ISO 8601 duration to readable format
function parseDuration(duration: string): string {
  const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
  if (!match) return "0:00";

  const hours = parseInt(match[1]) || 0;
  const minutes = parseInt(match[2]) || 0;
  const seconds = parseInt(match[3]) || 0;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// Fetch video transcript
export async function fetchTranscript(
  videoId: string,
): Promise<string> {
  // Note: Due to browser CORS restrictions, we cannot fetch YouTube transcripts directly
  // This would require a backend server or serverless function.
  // We return an empty string to signal that we should use the description instead.
  console.log('ℹ️ Transcripts unavailable client-side. Falling back to video description.');
  return "";
}

// Generate summary using Gemini API (Google)
export async function generateSummary(
  transcript: string,
  summaryLength: "brief" | "detailed" | "keypoints",
  includeTimestamps: boolean,
  metadata: any,
) {
  // Use transcript if available, otherwise fall back to description
  const contentToSummarize = transcript || metadata.description;

  if (!contentToSummarize) {
    throw new Error("No content available to summarize. (Transcript unavailable and description is empty)");
  }

  const prompt = buildPrompt(contentToSummarize, summaryLength, includeTimestamps);

  try {
    // Using gemini-2.5-flash as 1.5-flash is retired
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Gemini API Error: ${response.status} - ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error("Gemini returned an empty response.");
    }

    return parseSummaryResponse(generatedText, summaryLength, includeTimestamps);

  } catch (error) {
    console.error("Summary generation failed:", error);
    throw error;
  }
}

function buildPrompt(
  content: string,
  summaryLength: "brief" | "detailed" | "keypoints",
  includeTimestamps: boolean,
): string {
  // Instructions placed AT THE TOP for better adherence
  let prompt = `You are an expert video summarizer. Please analyze the video content provided below and generate a summary based on the following instructions:\n\n`;

  // Specific instructions based on user choice
  if (summaryLength === "brief") {
    prompt += "**Format:** Provide a concise summary in 2-3 short paragraphs. Focus only on the core message.\n";
  } else if (summaryLength === "detailed") {
    prompt += "**Format:** Provide a comprehensive and detailed summary. Cover all main topics, important nuances, and specific details mentioned in the text.\n";
  } else if (summaryLength === "keypoints") {
    prompt += "**Format:** specific instructions: Extract the key takeaways and list them as bullet points. Start every bullet point with the character '•'. Do not write a paragraph intro, just the list.\n";
  }

  if (includeTimestamps) {
    prompt += "**Timestamps:** Also identify 5-7 key moments. Format them strictly as 'MM:SS - Description' on their own lines. If the source text does not contain specific time cues, you may omit this section.\n";
  }

  prompt += `\n**Video Content to Summarize:**\n${content}\n\n`;
  
  return prompt;
}

function parseSummaryResponse(
  text: string,
  summaryLength: string,
  includeTimestamps: boolean,
) {
  let summaryText = text;
  let keyPoints: string[] = [];
  let timestamps: Array<{ time: string; description: string }> = [];

  // Extract key points
  if (summaryLength === "keypoints") {
    const lines = text.split("\n");
    keyPoints = lines
      .map((line) => line.trim())
      .filter((line) => line.startsWith("•") || line.startsWith("-") || line.match(/^\d+\./))
      .map((line) => line.replace(/^[-•*]\s*|^\d+\.\s*/, "").trim())
      .filter(Boolean);
    
    // If we successfully extracted points, clear the main text so it doesn't duplicate in the UI
    if (keyPoints.length > 0) {
      summaryText = ""; 
    }
  }

  // Extract timestamps
  if (includeTimestamps) {
    // Look for patterns like "05:20 - Description"
    const timestampRegex = /(\d{1,2}:\d{2})\s*[-–—:]\s*(.+)/g;
    let match;
    while ((match = timestampRegex.exec(text)) !== null) {
      timestamps.push({
        time: match[1],
        description: match[2].trim(),
      });
      // Remove the timestamp line from the main text to keep it clean
      // (Optional: depending on preference, but usually looks better removed if displayed separately)
      if (summaryLength !== "keypoints") {
         summaryText = summaryText.replace(match[0], "").trim();
      }
    }
  }

  // Clean up extra whitespace that might remain after removals
  summaryText = summaryText.replace(/\n{3,}/g, "\n\n").trim();

  return {
    text: summaryText,
    keyPoints:
      summaryLength === "keypoints" && keyPoints.length > 0 ? keyPoints : undefined,
    timestamps: timestamps.length > 0 ? timestamps : undefined,
  };
}

// Mock data functions for demonstration (Used only if keys are missing)
function getMockVideoMetadata(videoId: string) {
  return {
    title:
      "Sample YouTube Video - AI and Machine Learning Fundamentals",
    channelTitle: "Tech Education Channel",
    thumbnail: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
    duration: "15:42",
    publishedAt: new Date().toISOString(),
    description: "This is a sample description for the mock video about AI and Machine Learning."
  };
}