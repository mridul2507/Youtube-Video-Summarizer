import { Clock, User } from 'lucide-react';

interface VideoPreviewProps {
  metadata: {
    title: string;
    channelTitle: string;
    thumbnail: string;
    duration: string;
    publishedAt: string;
  };
}

export function VideoPreview({ metadata }: VideoPreviewProps) {
  return (
    <div className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
      <img
        src={metadata.thumbnail}
        alt={metadata.title}
        className="w-32 h-20 object-cover rounded flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="text-sm text-gray-900 dark:text-white line-clamp-2 mb-2">
          {metadata.title}
        </h3>
        <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span className="truncate">{metadata.channelTitle}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{metadata.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
