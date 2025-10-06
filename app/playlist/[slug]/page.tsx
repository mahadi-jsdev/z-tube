import VideoCardSkeleton from "@/components/skeletons/VideoCardSkeleton";
import VideoCard from "@/components/VideoCard";
import { getPlaylistDetails, Playlist, Video } from "@/lib/data";
import { ListVideo, Play } from "lucide-react";
import Link from "next/link";

export default async function PlaylistDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const playlist: Playlist | null = await getPlaylistDetails(params.slug);

  if (!playlist) {
    return (
      <div className="flex items-center justify-center h-screen text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Playlist not found</h1>
          <Link
            href="/profile?tab=playlists"
            className="text-[var(--primary-color)] hover:underline"
          >
            Return to Playlists
          </Link>
        </div>
      </div>
    );
  }

  const creatorName = playlist.profiles?.username || "Unknown Creator";
  const creatorAvatar =
    playlist.profiles?.avatar_url || "https://via.placeholder.com/40";
  const playlistVideos: Video[] =
    playlist.playlist_videos?.map((pv) => pv.videos).filter(Boolean) || [];

  return (
    <div className="p-6 overflow-y-auto">
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="relative w-full md:w-80 aspect-video md:aspect-square shrink-0 rounded-lg overflow-hidden bg-gray-800">
          <picture>
            <img
              src={
                playlistVideos[0]?.thumbnail_url ||
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=320&h=180&fit=crop"
              }
              alt={playlist.title}
              className="w-full h-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
            <ListVideo size={48} />
            <p className="text-2xl font-bold mt-2">{playlistVideos.length}</p>
            <p className="text-sm">videos</p>
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-white mb-2">
            {playlist.title}
          </h1>
          <p className="text-gray-400 text-lg mb-4">{playlist.description}</p>
          <div className="flex items-center gap-3 mb-4">
            <picture>
              <img
                src={creatorAvatar}
                alt={creatorName}
                className="w-10 h-10 rounded-full object-cover"
              />
            </picture>
            <p className="text-white font-semibold">{creatorName}</p>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            N/A views • Last updated{" "}
            {new Date(playlist.created_at).toLocaleDateString()}
          </p>
          <button className="flex items-center gap-2 rounded-full bg-[var(--primary-color)] px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700">
            <Play size={20} />
            Play all
          </button>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">
        Videos in this playlist
      </h2>
      <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {playlistVideos.length > 0
          ? playlistVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))
          : [...Array(4)].map((_, i) => <VideoCardSkeleton key={i} />)}
      </div>
    </div>
  );
}
