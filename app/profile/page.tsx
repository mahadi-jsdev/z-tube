"use client";

import ProfileAbout from "@/components/profile/ProfileAbout";
import ProfilePlaylists from "@/components/profile/ProfilePlaylists";
import ProfileHeaderSkeleton from "@/components/skeletons/ProfileHeaderSkeleton";
import ProfilePlaylistSkeleton from "@/components/skeletons/ProfilePlaylistSkeleton";
import VideoCardSkeleton from "@/components/skeletons/VideoCardSkeleton";
import VideoCard from "@/components/VideoCard";
import {
  getPlaylists,
  getProfileById,
  getVideos,
  Playlist,
  Video,
  type Profile,
} from "@/lib/data";
import { useEffect, useState } from "react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("videos");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileVideos, setProfileVideos] = useState<Video[]>([]);
  const [profilePlaylists, setProfilePlaylists] = useState<Playlist[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const demoProfileId = "0d1566dd-ef50-4011-12ac-aaaaaaaaaaaa";

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      if (demoProfileId) {
        const fetchedProfile = await getProfileById(demoProfileId);
        setProfile(fetchedProfile);

        const allVideos = await getVideos();
        setProfileVideos(
          allVideos.filter(
            (video: Video) => video.channel_id === demoProfileId,
          ),
        );

        const allPlaylists = await getPlaylists(demoProfileId);
        setProfilePlaylists(allPlaylists);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [demoProfileId]);

  const getTabClasses = (tabName: string) =>
    `whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition-colors duration-200 ${
      activeTab === tabName
        ? "border-[var(--primary-color)] text-[var(--primary-color)]"
        : "border-transparent text-gray-400 hover:border-gray-300 hover:text-gray-200"
    }`;

  if (isLoading) {
    return (
      <main className="p-4 overflow-auto">
        <ProfileHeaderSkeleton />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {[...Array(8)].map((_, i) => (
              <VideoCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="p-4 overflow-auto flex items-center justify-center h-full">
        <p className="text-lg text-gray-400">Profile not found.</p>
      </main>
    );
  }

  return (
    <main className="p-4 overflow-auto">
      <div
        className="h-48 w-full bg-cover bg-center bg-no-repeat md:h-64"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1507525428034-b723cf961dde?w=1200&h=300&fit=crop")`,
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-16 flex items-end gap-6 sm:-mt-20">
          <div
            className="h-32 w-32 shrink-0 rounded-full border-4 border-gray-900 bg-cover bg-center bg-no-repeat sm:h-40 sm:w-40"
            style={{
              backgroundImage: `url("${
                profile.avatar_url || "https://via.placeholder.com/40"
              }")`,
            }}
          />
          <div className="pb-4">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {profile.username || "Unknown User"}
            </h2>
            <p className="text-sm text-gray-400">
              @{profile.username || "unknown"} • N/A subscribers •{" "}
              {profileVideos.length} videos
            </p>
          </div>
        </div>
        <div className="mt-6 border-b border-gray-800">
          <nav aria-label="Tabs" className="-mb-px flex space-x-8">
            <button
              className={getTabClasses("videos")}
              onClick={() => setActiveTab("videos")}
            >
              Videos
            </button>
            <button
              className={getTabClasses("playlists")}
              onClick={() => setActiveTab("playlists")}
            >
              Playlists
            </button>
            <button
              className={getTabClasses("about")}
              onClick={() => setActiveTab("about")}
            >
              About
            </button>
          </nav>
        </div>

        {activeTab === "videos" && (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {profileVideos.length > 0 ? (
              profileVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))
            ) : (
              <p className="text-lg text-gray-400 text-center col-span-full mt-8">
                No videos uploaded by this user.
              </p>
            )}
          </div>
        )}

        {activeTab === "playlists" &&
          (profilePlaylists.length > 0 ? (
            <ProfilePlaylists userId={demoProfileId} />
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
              {[...Array(4)].map((_, i) => (
                <ProfilePlaylistSkeleton key={i} />
              ))}
            </div>
          ))}

        {activeTab === "about" && <ProfileAbout profileId={demoProfileId} />}
      </div>
    </main>
  );
}
