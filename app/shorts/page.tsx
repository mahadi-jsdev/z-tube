import VideoCardSkeleton from "@/components/skeletons/VideoCardSkeleton";
import VideoCard from "@/components/VideoCard";
import { getVideos, Video } from "@/lib/data";
import { v4 as uuidv4 } from "uuid";

export default async function Shorts() {
  const allVideos: Video[] = await getVideos();
  const shortsVideos = allVideos.slice(0, 8);

  return (
    <div className="p-6 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Shorts</h1>

      {shortsVideos.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}

          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}

          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}

          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}

          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}

          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}

          {shortsVideos.map((video) => (
            <VideoCard key={uuidv4()} video={video} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
          {[...Array(8)].map((_, i) => (
            <VideoCardSkeleton key={i} />
          ))}
        </div>
      )}
    </div>
  );
}
