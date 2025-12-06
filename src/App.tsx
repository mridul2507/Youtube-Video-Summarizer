import { useState, useEffect } from "react";
import { Moon, Sun, History, X } from "lucide-react";
import { VideoInput } from "./components/VideoInput";
import { SummaryDisplay } from "./components/SummaryDisplay";
import { HistoryPanel } from "./components/HistoryPanel";
import { InfoSection } from "./components/InfoSection";

export interface VideoSummary {
  id: string;
  videoId: string;
  metadata: {
    title: string;
    channelTitle: string;
    thumbnailUrl: string;
    duration: string;
    description?: string;
  };
  summary: {
    text: string;
    timestamps?: Array<{ time: string; description: string }>;
  };
  summaryLength: "brief" | "detailed" | "keypoints";
  includeTimestamps: boolean;
  timestamp: string;
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [currentSummary, setCurrentSummary] = useState<any>(null);
  const [summaries, setSummaries] = useState<any[]>(() => {
    const saved = localStorage.getItem('summaryHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('summaryHistory', JSON.stringify(summaries));
  }, [summaries]);

  const handleSummaryGenerated = (summary: any) => {
    setCurrentSummary(summary);
    const newSummaries = [summary, ...summaries.slice(0, 9)]; // Keep last 10
    setSummaries(newSummaries);
  };

  const handleSelectSummary = (summary: any) => {
    setCurrentSummary(summary);
  };

  const handleDeleteSummary = (summaryId: string) => {
    const newSummaries = summaries.filter((summary) => summary.id !== summaryId);
    setSummaries(newSummaries);
  };

  const handleClearHistory = () => {
    setSummaries([]);
    localStorage.removeItem('summaryHistory');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDarkMode ? "dark bg-gradient-to-br from-teal-950 via-slate-900 to-cyan-950" : "bg-gradient-to-br from-teal-100 via-cyan-50 to-slate-100"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1
              className={`text-3xl mb-2 ${
                isDarkMode ? "text-white" : "bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent"
              }`}
            >
              YouTube Video Summarizer
            </h1>
            <p
              className={`${isDarkMode ? "text-slate-400" : "text-slate-600"}`}
            >
              Get instant summaries of any YouTube video
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-slate-800 hover:bg-slate-700 text-white"
                  : "bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 shadow-sm"
              }`}
              aria-label="Toggle history"
            >
              {showHistory ? (
                <X className="w-5 h-5" />
              ) : (
                <History className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? "bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white shadow-lg shadow-teal-500/30"
                  : "bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white shadow-sm"
              }`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={showHistory ? "lg:col-span-2" : "lg:col-span-3"}>
            <VideoInput
              onSummaryGenerated={handleSummaryGenerated}
              isDarkMode={isDarkMode}
            />

            {currentSummary && (
              <SummaryDisplay
                summary={currentSummary}
                isDarkMode={isDarkMode}
              />
            )}
          </div>

          {showHistory && (
            <div className="lg:col-span-1">
              <HistoryPanel
                summaries={summaries}
                onSelectSummary={handleSelectSummary}
                onDeleteSummary={handleDeleteSummary}
                onClearHistory={handleClearHistory}
                isDarkMode={isDarkMode}
              />
            </div>
          )}
        </div>

        {/* Info Section - Shows when no summary is displayed */}
        {!currentSummary && !showHistory && (
          <InfoSection isDarkMode={isDarkMode} />
        )}
      </div>
    </div>
  );
}