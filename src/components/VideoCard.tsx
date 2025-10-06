import Link from "next/link";
import { Clock } from "lucide-react";
import { Video } from "@/lib/data";

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  const channelName = video.profiles?.username || "Unknown Channel";
  const channelAvatar =
    video.profiles?.avatar_url || "https://via.placeholder.com/40";

  return (
    <Link
      href={`/video/${video.slug}`}
      className="group flex flex-col gap-3 transition-transform duration-200 hover:scale-105"
    >
      <div className="relative">
        <picture>
          <img
            alt={video.title}
            src={video.thumbnail_url || "https://via.placeholder.com/320x180"}
            className="w-full object-cover aspect-video rounded-xl transition-all duration-300 group-hover:brightness-110"
          />
        </picture>
        {video.duration && (
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
            <Clock size={12} />
            {video.duration}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <picture>
          <img
            alt={channelName}
            className="w-9 h-9 rounded-full mt-1 object-cover flex-shrink-0"
            src={channelAvatar}
          />
        </picture>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold leading-tight text-white group-hover:text-[var(--primary-color)] transition-colors line-clamp-2">
            {video.title}
          </h3>
          <p className="text-[var(--text-secondary)] text-sm mt-1">
            {channelName}
          </p>
          <div className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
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
        </div>
      </div>
    </Link>
  );
}

