import VideoCard from "@/components/VideoCard";
import { Video } from "@/lib/data";

interface HorizontalVideoScrollerProps {
  title: string;
  videos: Video[];
}

export default function HorizontalVideoScroller({ title, videos }: HorizontalVideoScrollerProps) {
  if (videos.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      {title && <h2 className="text-xl font-bold text-white mb-4">{title}</h2>}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {videos.map((video) => (
          <div key={video.id} className="flex-none w-72">
            <VideoCard video={video} />
          </div>
        ))}
      </div>
    </div>
  );
}