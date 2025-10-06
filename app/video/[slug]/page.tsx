import VideoPlayer from "@/components/VideoPlayer";
import VideoPageSkeleton from "@/components/skeletons/VideoPageSkeleton";
import { Comment, getVideoBySlug, getVideoDetails, Video } from "@/lib/data";
import { Clock, Rss, ThumbsDown, ThumbsUp } from "lucide-react";
import Link from "next/link";

export default async function VideoPage(props: {
  params: {
    slug: string;
  };
}) {
  const { slug } = props.params;
  const video = await getVideoBySlug(slug);

  if (!video) {
    return <VideoPageSkeleton />;
  }

  const { comments, relatedVideos } = await getVideoDetails(video.id);

  const channelName = video.profiles?.username || "Unknown Channel";
  const channelAvatar =
    video.profiles?.avatar_url || "https://via.placeholder.com/40";

  return (
    <div className="overflow-y-auto p-4">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-800">
            <VideoPlayer
              videoUrl={video.video_url}
              thumbnailUrl={
                video.thumbnail_url || "https://via.placeholder.com/1280x720"
              }
            />
          </div>

          <div className="mt-6">
            <h1 className="text-2xl font-bold text-white">{video.title}</h1>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12"
                  style={{ backgroundImage: `url(${channelAvatar})` }}
                />
                <div>
                  <p className="font-semibold text-white">{channelName}</p>
                  <p className="text-sm text-gray-400">10.2K subscribers</p>
                </div>
                <button className="rounded-full bg-[var(--primary-color)] px-6 py-2 font-semibold text-white transition-colors hover:bg-red-700 flex items-center gap-2">
                  <Rss size={16} />
                  Subscribe
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 rounded-full bg-[var(--surface-color)] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#3f3f3f]">
                  <ThumbsUp size={18} />
                  <span>55K</span>
                </button>
                <button className="flex items-center gap-2 rounded-full bg-[var(--surface-color)] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#3f3f3f]">
                  <ThumbsDown size={18} />
                  <span>1.2K</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[var(--surface-color)] rounded-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm font-semibold text-white">
                {video.views?.toLocaleString()} views
              </span>
              <span className="text-sm text-gray-400">
                {new Date(video.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="text-white leading-relaxed">{video.description}</p>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-bold text-white mb-4">
              Comments ({comments.length})
            </h3>
            <div className="space-y-6">
              {comments.length > 0 ? (
                comments.map((comment: Comment) => (
                  <div key={comment.id} className="flex gap-4">
                    <div
                      className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                      style={{
                        backgroundImage: `url(${
                          comment.profiles?.avatar_url ||
                          "https://via.placeholder.com/40"
                        })`,
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <p className="font-semibold text-white">
                          {comment.profiles?.username || "Unknown User"}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(comment.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="mt-1 text-white">{comment.content}</p>
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-400">
                        <button className="flex items-center gap-1 hover:text-white transition-colors">
                          <ThumbsUp size={14} />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="hover:text-white transition-colors">
                          <ThumbsDown size={14} />
                        </button>
                        <button className="font-semibold hover:text-white transition-colors">
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-400">
                  No comments yet. Be the first to comment!
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-4">
          <h3 className="text-lg font-bold text-white mb-4">Related videos</h3>
          {relatedVideos.length > 0 ? (
            <>
              {relatedVideos.map((relatedVideo: Video) => (
                <Link
                  key={relatedVideo.id}
                  href={`/video/${relatedVideo.slug}`}
                  className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-[var(--surface-color)]"
                >
                  <div className="relative shrink-0">
                    <div
                      className="bg-center bg-no-repeat aspect-video bg-cover rounded-md w-40"
                      style={{
                        backgroundImage: `url(${
                          relatedVideo.thumbnail_url ||
                          "https://via.placeholder.com/160x90"
                        })`,
                      }}
                    />
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 py-0.5 rounded flex items-center gap-1">
                      <Clock size={10} />
                      {relatedVideo.duration || "N/A"}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-white text-sm leading-tight group-hover:text-[var(--primary-color)] transition-colors line-clamp-2">
                      {relatedVideo.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {relatedVideo.profiles?.username || "Unknown Channel"}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <span>{relatedVideo.views?.toLocaleString()} views</span>
                      <span>•</span>
                      <span>
                        {new Date(relatedVideo.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}

              {relatedVideos.map((relatedVideo: Video) => (
                <Link
                  key={relatedVideo.id}
                  href={`/video/${relatedVideo.slug}`}
                  className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-[var(--surface-color)]"
                >
                  <div className="relative shrink-0">
                    <div
                      className="bg-center bg-no-repeat aspect-video bg-cover rounded-md w-40"
                      style={{
                        backgroundImage: `url(${
                          relatedVideo.thumbnail_url ||
                          "https://via.placeholder.com/160x90"
                        })`,
                      }}
                    />
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 py-0.5 rounded flex items-center gap-1">
                      <Clock size={10} />
                      {relatedVideo.duration || "N/A"}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-white text-sm leading-tight group-hover:text-[var(--primary-color)] transition-colors line-clamp-2">
                      {relatedVideo.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {relatedVideo.profiles?.username || "Unknown Channel"}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <span>{relatedVideo.views?.toLocaleString()} views</span>
                      <span>•</span>
                      <span>
                        {new Date(relatedVideo.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </>
          ) : (
            <p className="text-gray-400">No related videos found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
