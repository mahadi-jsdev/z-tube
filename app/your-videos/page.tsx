import YourVideoTableSkeleton from "@/components/skeletons/YourVideoTableSkeleton";
import YourVideoTable from "@/components/your-videos/YourVideoTable";
import { getVideos, Video } from "@/lib/data";

export default async function YourVideos() {
  const uploadedVideos: Video[] = await getVideos();

  return (
    <div className="p-6 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Your Videos</h1>

      {uploadedVideos.length > 0 ? (
        <YourVideoTable videos={uploadedVideos} />
      ) : (
        <YourVideoTableSkeleton />
      )}
    </div>
  );
}
