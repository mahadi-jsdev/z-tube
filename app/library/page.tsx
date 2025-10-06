import ProfilePlaylists from "@/components/profile/ProfilePlaylists";
import HorizontalVideoScroller from "@/components/shared/HorizontalVideoScroller";
import ProfilePlaylistSkeleton from "@/components/skeletons/ProfilePlaylistSkeleton";
import VideoCardSkeleton from "@/components/skeletons/VideoCardSkeleton";
import { getPlaylists, getVideos, Playlist, Video } from "@/lib/data";
import { Clock5, History, ListVideo } from "lucide-react";
import Link from "next/link";

export default async function Library() {
  const allVideos: Video[] = await getVideos();
  const allPlaylists: Playlist[] = await getPlaylists();

  const recentHistory = allVideos.slice(0, 5);
  const watchLaterVideos = allVideos.slice(4, 9);

  return (
    <div className="p-6 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-8 text-white">Library</h1>

      {/* Recent History Section */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <History size={20} /> Recent History
          </h2>
          <Link
            href="/history"
            className="text-[var(--primary-color)] hover:underline text-sm"
          >
            View all
          </Link>
        </div>
        {recentHistory.length > 0 ? (
          <HorizontalVideoScroller title="" videos={recentHistory} />
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex-none w-72">
                <VideoCardSkeleton />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Watch Later Section */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock5 size={20} /> Watch Later
          </h2>
          <Link
            href="/watch-later"
            className="text-[var(--primary-color)] hover:underline text-sm"
          >
            View all
          </Link>
        </div>
        {watchLaterVideos.length > 0 ? (
          <HorizontalVideoScroller title="" videos={watchLaterVideos} />
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex-none w-72">
                <VideoCardSkeleton />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Playlists Section */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ListVideo size={20} /> Your Playlists
          </h2>
          <Link
            href="/profile?tab=playlists"
            className="text-[var(--primary-color)] hover:underline text-sm"
          >
            View all
          </Link>
        </div>
        {allPlaylists.length > 0 ? (
          <ProfilePlaylists />
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {[...Array(4)].map((_, i) => (
              <ProfilePlaylistSkeleton key={i} />
            ))}
          </div>
        )}
      </div>

      {allVideos.length === 0 && allPlaylists.length === 0 && (
        <p className="text-lg text-gray-400 text-center mt-8">
          Your library is empty. Start exploring videos!
        </p>
      )}
    </div>
  );
}
