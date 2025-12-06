interface SummaryOptionsProps {
  summaryLength: 'brief' | 'detailed' | 'keypoints';
  setSummaryLength: (length: 'brief' | 'detailed' | 'keypoints') => void;
  includeTimestamps: boolean;
  setIncludeTimestamps: (include: boolean) => void;
  disabled?: boolean;
}

export function SummaryOptions({
  summaryLength,
  setSummaryLength,
  includeTimestamps,
  setIncludeTimestamps,
  disabled,
}: SummaryOptionsProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
          Summary Length
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['brief', 'detailed', 'keypoints'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSummaryLength(option)}
              disabled={disabled}
              className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
                summaryLength === option
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {option === 'keypoints' ? 'Key Points' : option}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="timestamps"
          checked={includeTimestamps}
          onChange={(e) => setIncludeTimestamps(e.target.checked)}
          disabled={disabled}
          className="w-4 h-4 text-blue-600 bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500"
        />
        <label htmlFor="timestamps" className="text-sm text-gray-700 dark:text-gray-300">
          Include timestamps
        </label>
      </div>
    </div>
  );
}
