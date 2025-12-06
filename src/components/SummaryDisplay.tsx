import { Copy, Download, Check } from 'lucide-react';
import { useState } from 'react';

interface SummaryDisplayProps {
  summary: {
    metadata: {
      title: string;
      channelTitle: string;
    };
    summary: {
      text: string;
      keyPoints?: string[];
      timestamps?: Array<{ time: string; description: string }>;
    };
    summaryLength: string;
  };
  isDarkMode: boolean;
}

export function SummaryDisplay({ summary, isDarkMode }: SummaryDisplayProps) {
  const [copied, setCopied] = useState(false);

  // Helper function to convert **text** into bold elements
  const renderFormattedText = (text: string) => {
    if (!text) return null;
    
    // Split the text by the ** pattern
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      // Check if the part starts and ends with **
      if (part.startsWith('**') && part.endsWith('**')) {
        // Remove the ** and wrap in a strong tag
        return (
          <strong key={index} className={`font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      // Return regular text
      return part;
    });
  };

  const handleCopy = async () => {
    const text = formatSummaryForExport();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const text = formatSummaryForExport();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${summary.metadata.title.slice(0, 50)}-summary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatSummaryForExport = () => {
    let text = `VIDEO SUMMARY\n\n`;
    text += `Title: ${summary.metadata.title}\n`;
    text += `Channel: ${summary.metadata.channelTitle}\n`;
    text += `Summary Type: ${summary.summaryLength}\n\n`;
    text += `${summary.summary.text}\n\n`;

    if (summary.summary.keyPoints && summary.summary.keyPoints.length > 0) {
      text += `KEY POINTS:\n`;
      summary.summary.keyPoints.forEach((point, index) => {
        text += `${index + 1}. ${point}\n`;
      });
      text += `\n`;
    }

    if (summary.summary.timestamps && summary.summary.timestamps.length > 0) {
      text += `TIMESTAMPS:\n`;
      summary.summary.timestamps.forEach((ts) => {
        text += `${ts.time} - ${ts.description}\n`;
      });
    }

    return text;
  };

  return (
    <div className={`rounded-xl shadow-sm border p-6 mt-6 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className={`${isDarkMode ? "text-white" : "text-slate-900"} mb-1`}>Summary</h2>
          <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
            {summary.metadata.title}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className={`p-2 rounded-lg transition-colors ${
              copied 
                ? "bg-green-100 dark:bg-green-900/30" 
                : isDarkMode 
                  ? "bg-slate-800 hover:bg-slate-700" 
                  : "bg-slate-100 hover:bg-slate-200"
            }`}
            title="Copy to clipboard"
          >
            {copied ? (
              <Check className={`w-4 h-4 ${isDarkMode ? "text-green-400" : "text-green-600"}`} />
            ) : (
              <Copy className={`w-4 h-4 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`} />
            )}
          </button>
          <button
            onClick={handleDownload}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? "bg-slate-800 hover:bg-slate-700" : "bg-slate-100 hover:bg-slate-200"
            }`}
            title="Download summary"
          >
            <Download className={`w-4 h-4 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`} />
          </button>
        </div>
      </div>

      <div className="prose prose-sm dark:prose-invert max-w-none">
        {/* Updated to use renderFormattedText */}
        <div className={`whitespace-pre-wrap ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
          {renderFormattedText(summary.summary.text)}
        </div>

        {summary.summary.keyPoints && summary.summary.keyPoints.length > 0 && (
          <div className="mt-6">
            <h3 className={`mb-3 ${isDarkMode ? "text-white" : "text-slate-900"}`}>Key Points</h3>
            <ul className="space-y-2">
              {summary.summary.keyPoints.map((point, index) => (
                <li key={index} className={`${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                  {/* Also formatted Key Points in case they contain bold text */}
                  {renderFormattedText(point)}
                </li>
              ))}
            </ul>
          </div>
        )}

        {summary.summary.timestamps && summary.summary.timestamps.length > 0 && (
          <div className="mt-6">
            <h3 className={`mb-3 ${isDarkMode ? "text-white" : "text-slate-900"}`}>Key Timestamps</h3>
            <div className="space-y-3">
              {summary.summary.timestamps.map((ts, index) => (
                <div
                  key={index}
                  className={`flex gap-3 p-3 rounded-lg ${isDarkMode ? "bg-slate-800/50" : "bg-teal-50"}`}
                >
                  <span className={`shrink-0 font-medium ${isDarkMode ? "text-teal-400" : "text-teal-600"}`}>
                    {ts.time}
                  </span>
                  <span className={`${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                    {/* Also formatted descriptions */}
                    {renderFormattedText(ts.description)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}