"use client";

import HistoryVideoItem from "@/components/history/HistoryVideoItem";
import HistoryVideoItemSkeleton from "@/components/skeletons/HistoryVideoItemSkeleton";
import { getVideos, Video } from "@/lib/data";
import { Clock5 } from "lucide-react";
import { useEffect, useState } from "react";

export default function WatchLater() {
  const [savedVideos, setSavedVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInitialVideos = async () => {
      setIsLoading(true);
      const allVideos = await getVideos();
      setSavedVideos(allVideos.slice(1, 5));
      setIsLoading(false);
    };
    fetchInitialVideos();
  }, []);

  const handleRemoveVideo = (videoIdToRemove: string) => {
    setSavedVideos((prevVideos) =>
      prevVideos.filter((video) => video.id !== videoIdToRemove)
    );
  };

  return (
    <div className="p-6 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Watch Later</h1>

      {isLoading ? (
        <div className="flex flex-col gap-4">
          {[...Array(3)].map((_, i) => (
            <HistoryVideoItemSkeleton key={i} />
          ))}
        </div>
      ) : savedVideos.length > 0 ? (
        <div className="flex flex-col gap-4">
          {savedVideos.map((video) => (
            <HistoryVideoItem
              key={video.id}
              video={video}
              onRemove={handleRemoveVideo}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-700 p-12 text-center mt-8">
          <Clock5 size={48} className="text-gray-400" />
          <p className="mt-4 text-lg font-semibold text-white">
            No videos saved for later.
          </p>
          <p className="mt-1 text-sm text-gray-400">
            Add videos to your Watch Later list to easily find them here.
          </p>
        </div>
      )}
    </div>
  );
}
