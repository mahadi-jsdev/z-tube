import VideoCardSkeleton from "@/components/skeletons/VideoCardSkeleton";
import VideoCard from "@/components/VideoCard";
import { getVideos, Video } from "@/lib/data";

export default async function Videos() {
  const videos: Video[] = await getVideos();

  return (
    <div className="p-6 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
      {videos.length > 0
        ? videos.map((item) => <VideoCard key={item.id} video={item} />)
        : [...Array(8)].map((_, i) => <VideoCardSkeleton key={i} />)}
    </div>
  );
}
