import Link from "next/link";
import { ListVideo } from "lucide-react";
import { getPlaylists, Playlist } from "@/lib/data";
import ProfilePlaylistSkeleton from "@/components/skeletons/ProfilePlaylistSkeleton";

interface ProfilePlaylistsProps {
  userId?: string;
}

export default async function ProfilePlaylists({ userId }: ProfilePlaylistsProps) {
  const playlists: Playlist[] = await getPlaylists(userId);

  return (
    <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
      {playlists.length > 0 ? (
        playlists.map((playlist) => (
          <Link key={playlist.id} href={`/playlist/${playlist.id}`} className="group">
            <div className="aspect-h-9 aspect-w-16 w-full overflow-hidden rounded-lg bg-gray-800 relative">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=320&h=180&fit=crop"
                alt={playlist.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ListVideo size={48} className="text-white" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 flex items-center justify-between">
                <span className="text-sm font-medium">{playlist.title}</span>
                <span className="text-xs">N/A videos</span>
              </div>
            </div>
          </Link>
        ))
      ) : (
        [...Array(4)].map((_, i) => <ProfilePlaylistSkeleton key={i} />)
      )}
    </div>
  );
}