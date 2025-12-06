import { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import { VideoPreview } from './VideoPreview';
import { SummaryOptions } from './SummaryOptions';
import { getVideoId, fetchVideoMetadata, fetchTranscript, generateSummary } from '../utils/youtube';

interface VideoInputProps {
  onSummaryGenerated: (summary: any) => void;
  isDarkMode: boolean;
}

export function VideoInput({ onSummaryGenerated, isDarkMode }: VideoInputProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [videoData, setVideoData] = useState<any>(null);
  const [summaryLength, setSummaryLength] = useState<'brief' | 'detailed' | 'keypoints'>('detailed');
  const [includeTimestamps, setIncludeTimestamps] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setVideoData(null);

    const videoId = getVideoId(url);
    if (!videoId) {
      setError('Invalid YouTube URL. Please enter a valid YouTube video link.');
      return;
    }

    setLoading(true);

    try {
      // Fetch video metadata
      const metadata = await fetchVideoMetadata(videoId);
      setVideoData(metadata);

      // Fetch transcript (uses demo data due to CORS restrictions)
      const transcript = await fetchTranscript(videoId);

      // Generate summary
      const summary = await generateSummary(transcript, summaryLength, includeTimestamps, metadata);

      onSummaryGenerated({
        id: Date.now().toString(),
        videoId,
        metadata,
        summary,
        summaryLength,
        includeTimestamps,
        timestamp: new Date().toISOString(),
      });
      
      setUrl('');
    } catch (err: any) {
      setError(err.message || 'Failed to process video. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`rounded-xl shadow-sm border p-6 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="video-url" className={`block text-sm mb-2 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
            YouTube Video URL
          </label>
          <div className="relative">
            <input
              id="video-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none ${
                isDarkMode 
                  ? "bg-slate-800 border-slate-700 text-white placeholder-slate-400" 
                  : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500"
              }`}
              disabled={loading}
            />
            <Search className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? "text-slate-400" : "text-slate-400"}`} />
          </div>
        </div>

        <SummaryOptions
          summaryLength={summaryLength}
          setSummaryLength={setSummaryLength}
          includeTimestamps={includeTimestamps}
          setIncludeTimestamps={setIncludeTimestamps}
          disabled={loading}
        />

        {error && (
          <div className={`flex items-start gap-3 p-4 border rounded-lg ${
            isDarkMode ? "bg-red-900/20 border-red-800" : "bg-red-50 border-red-200"
          }`}>
            <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDarkMode ? "text-red-400" : "text-red-600"}`} />
            <p className={`text-sm ${isDarkMode ? "text-red-200" : "text-red-800"}`}>{error}</p>
          </div>
        )}

        {videoData && (
          <VideoPreview metadata={videoData} />
        )}

        <button
          type="submit"
          disabled={loading || !url}
          className={`w-full px-6 py-3 text-white rounded-lg transition-all flex items-center justify-center gap-2 ${
            loading || !url
              ? isDarkMode ? "bg-slate-700 cursor-not-allowed" : "bg-slate-300 cursor-not-allowed"
              : "bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 shadow-lg shadow-teal-500/30"
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            'Generate Summary'
          )}
        </button>
      </form>
    </div>
  );
}