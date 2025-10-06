import Link from "next/link";
import { Profile } from "@/lib/data";

interface ChannelAvatarProps {
  channel: {
    id: string;
    name: string;
    avatar: string;
    slug: string;
  };
}

export default function ChannelAvatar({ channel }: ChannelAvatarProps) {
  return (
    <Link href={`/profile/${channel.id}`} className="flex flex-col items-center gap-2 group">
      <img
        src={channel.avatar}
        alt={channel.name}
        className="w-16 h-16 rounded-full object-cover border-2 border-transparent group-hover:border-[var(--primary-color)] transition-colors"
      />
      <p className="text-sm text-white group-hover:text-[var(--primary-color)] transition-colors line-clamp-1">
        {channel.name}
      </p>
    </Link>
  );
}