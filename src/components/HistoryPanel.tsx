import { History, Trash2, Clock } from 'lucide-react';

interface HistoryPanelProps {
  summaries: any[];
  onSelectSummary: (item: any) => void;
  onDeleteSummary: (id: string) => void;
  onClearHistory: () => void;
  isDarkMode: boolean;
}

export function HistoryPanel({ summaries, onSelectSummary, onDeleteSummary, onClearHistory, isDarkMode }: HistoryPanelProps) {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className={`rounded-xl shadow-sm border p-6 sticky top-24 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className={`w-5 h-5 ${isDarkMode ? "text-teal-400" : "text-teal-600"}`} />
          <h2 className={`${isDarkMode ? "text-white" : "text-slate-900"}`}>History</h2>
        </div>
        {summaries.length > 0 && (
          <button
            onClick={onClearHistory}
            className={`p-1 transition-colors ${
              isDarkMode ? "text-slate-400 hover:text-red-400" : "text-slate-500 hover:text-red-600"
            }`}
            title="Clear history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {summaries.length === 0 ? (
        <p className={`text-sm text-center py-8 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
          No summaries yet. Generate your first summary to see it here.
        </p>
      ) : (
        <div className="space-y-2 max-h-[calc(100vh-12rem)] overflow-y-auto">
          {summaries.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectSummary(item)}
              className={`w-full text-left p-3 rounded-lg border transition-colors group ${
                isDarkMode 
                  ? "bg-slate-800/50 hover:bg-slate-800 border-slate-700" 
                  : "bg-slate-50 hover:bg-slate-100 border-slate-200"
              }`}
            >
              <div className="flex gap-3">
                <img
                  src={item.metadata.thumbnailUrl}
                  alt={item.metadata.title}
                  className="w-16 h-10 object-cover rounded flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm line-clamp-2 mb-1 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    {item.metadata.title}
                  </p>
                  <div className={`flex items-center gap-2 text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(item.timestamp)}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
