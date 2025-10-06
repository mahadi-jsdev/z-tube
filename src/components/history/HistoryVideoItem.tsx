import Link from "next/link";
import { XCircle } from "lucide-react";
import { Video } from "@/lib/data";

interface HistoryVideoItemProps {
  video: Video;
  onRemove?: (videoId: string) => void;
}

export default function HistoryVideoItem({
  video,
  onRemove,
}: HistoryVideoItemProps) {
  const channelName = video.profiles?.username || "Unknown Channel";

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg hover:bg-[var(--surface-color)] transition-colors relative group">
      <Link href={`/video/${video.slug}`} className="shrink-0">
        <picture>
          <img
            alt={video.title}
            src={video.thumbnail_url || "https://via.placeholder.com/320x180"}
            className="w-full sm:w-64 object-cover aspect-video rounded-md"
          />
        </picture>
      </Link>
      <div className="flex-1 flex flex-col">
        <Link href={`/video/${video.slug}`}>
          <h3 className="text-lg font-semibold text-white hover:text-[var(--primary-color)] transition-colors line-clamp-2">
            {video.title}
          </h3>
        </Link>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          {channelName}
        </p>
        <div className="flex items-center gap-2 text-[var(--text-secondary)] text-sm mt-1">
          <span>{video.views?.toLocaleString()} views</span>
          {video.category && (
            <>
              <span className="text-xs">•</span>
              <span className="bg-[var(--surface-color)] px-2 py-0.5 rounded text-xs">
                {video.category}
              </span>
            </>
          )}
        </div>
        {onRemove && (
          <button
            onClick={() => onRemove(video.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label={`Remove ${video.title} from list`}
          >
            <XCircle size={20} />
          </button>
        )}
      </div>
    </div>
  );
}

