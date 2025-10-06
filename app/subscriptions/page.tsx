import VideoCardSkeleton from "@/components/skeletons/VideoCardSkeleton";
import ChannelAvatar from "@/components/subscriptions/ChannelAvatar";
import VideoCard from "@/components/VideoCard";
import { getSubscribedChannels, getVideos, Profile, Video } from "@/lib/data";

export default async function Subscriptions() {
  const subscribedChannels: Profile[] = await getSubscribedChannels();
  const videos: Video[] = await getVideos();

  return (
    <div className="p-4 overflow-y-auto">
      <div className="border-b border-[var(--surface-color)] pb-6 mb-6">
        <h2 className="text-xl font-bold text-white mb-4">
          Channels you follow
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
          {subscribedChannels.length > 0 ? (
            <>
              {subscribedChannels.map((channel) => (
                <ChannelAvatar
                  key={channel.id}
                  channel={{
                    id: channel.id,
                    name: channel.username || "Unknown",
                    avatar:
                      channel.avatar_url || "https://via.placeholder.com/40",
                    slug: channel.id,
                  }}
                />
              ))}

              {subscribedChannels.map((channel) => (
                <ChannelAvatar
                  key={channel.id}
                  channel={{
                    id: channel.id,
                    name: channel.username || "Unknown",
                    avatar:
                      channel.avatar_url || "https://via.placeholder.com/40",
                    slug: channel.id,
                  }}
                />
              ))}
            </>
          ) : (
            [...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 animate-pulse"
              >
                <div className="w-16 h-16 rounded-full bg-gray-700" />
                <div className="h-4 bg-gray-700 rounded w-20" />
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex gap-3 pb-4 overflow-x-auto scrollbar-hide">
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white text-black px-4">
          <p className="text-sm font-medium leading-normal">All</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors px-4">
          <p className="text-white text-sm font-medium leading-normal">
            Recently uploaded
          </p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors px-4">
          <p className="text-white text-sm font-medium leading-normal">
            Watched
          </p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors px-4">
          <p className="text-white text-sm font-medium leading-normal">
            Unwatched
          </p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors px-4">
          <p className="text-white text-sm font-medium leading-normal">Live</p>
        </button>
        <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors px-4">
          <p className="text-white text-sm font-medium leading-normal">
            Continue watching
          </p>
        </button>
      </div>
      <div className="space-y-8">
        <div>
          <h3 className="text-white text-xl font-bold leading-tight tracking-tight px-2 pb-4">
            Latest from your subscriptions
          </h3>
          {videos.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 px-2">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}

              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}

              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}

              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}

              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}

              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6 px-2">
              {[...Array(4)].map((_, i) => (
                <VideoCardSkeleton key={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
