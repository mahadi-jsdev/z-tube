import { getProfileById, Profile } from "@/lib/data";

interface ProfileAboutProps {
  profileId: string;
}

export default async function ProfileAbout({ profileId }: ProfileAboutProps) {
  const profile: Profile | null = await getProfileById(profileId);

  if (!profile) {
    return (
      <div className="mt-8 bg-[var(--surface-color)] p-6 rounded-lg shadow-md text-center text-gray-400">
        Profile details not found.
      </div>
    );
  }

  return (
    <div className="mt-8 bg-[var(--surface-color)] p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold text-white mb-4">Channel Details</h2>
      <div className="space-y-4 text-gray-300">
        <p>
          {profile.bio || "No bio available."}
        </p>
        <p>
          **Joined:** {new Date(profile.created_at).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}