"use client";

import HistoryVideoItem from "@/components/history/HistoryVideoItem";
import HistoryVideoItemSkeleton from "@/components/skeletons/HistoryVideoItemSkeleton";
import { getVideos, Video } from "@/lib/data";
import { History as HistoryIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function History() {
  const [watchedVideos, setWatchedVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInitialVideos = async () => {
      setIsLoading(true);
      const allVideos = await getVideos();
      setWatchedVideos(allVideos.slice(0, 6));
      setIsLoading(false);
    };
    fetchInitialVideos();
  }, []);

  const handleClearHistory = () => {
    setWatchedVideos([]);
    alert("Watch history cleared!");
  };

  const handleRemoveVideo = (videoIdToRemove: string) => {
    setWatchedVideos((prevVideos) =>
      prevVideos.filter((video) => video.id !== videoIdToRemove)
    );
  };

  return (
    <div className="p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Watch History</h1>
        {watchedVideos.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="flex items-center gap-2 rounded-full bg-[var(--surface-color)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3f3f3f]"
          >
            <HistoryIcon size={16} />
            Clear all watch history
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-4">
          {[...Array(3)].map((_, i) => (
            <HistoryVideoItemSkeleton key={i} />
          ))}
        </div>
      ) : watchedVideos.length > 0 ? (
        <div className="flex flex-col gap-4">
          {watchedVideos.map((video) => (
            <HistoryVideoItem
              key={video.id}
              video={video}
              onRemove={handleRemoveVideo}
            />
          ))}
        </div>
      ) : (
        <p className="text-lg text-gray-400 text-center mt-8">
          You haven&apos;t watched any videos yet.
        </p>
      )}
    </div>
  );
}
