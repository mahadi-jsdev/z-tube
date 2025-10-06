"use client";

import {
  Clock5,
  FilePlay,
  History,
  House,
  ListVideo,
  SquarePlay,
  TvMinimalPlay,
  User,
  Settings,
  HelpCircle,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AsideMenu() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="w-64 sticky top-0 bg-[var(--background-color)] flex-shrink-0 p-4 border-r border-[var(--surface-color)] h-screen overflow-y-auto">
      <Link
        href="/"
        className="flex items-center gap-3 p-4 mb-6 hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
          <svg
            className="h-6 w-6 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M21.928 7.424a2.918 2.918 0 0 0-2.063-2.064C18.2 4.5 12 4.5 12 4.5s-6.2 0-7.865.86c-1.002.55-1.782 1.33-2.064 2.064C2.1 9.088 2.1 12 2.1 12s0 2.912.863 4.576c.282.734 1.062 1.514 2.064 2.064C6.8 19.5 12 19.5 12 19.5s6.2 0 7.865-.86c1.002-.55 1.782-1.33 2.064-2.064C21.9 14.912 21.9 12 21.9 12s0-2.912-.863-4.576ZM9.9 14.4v-4.8l4.2 2.4-4.2 2.4Z"></path>
          </svg>
        </div>
        <h1 className="text-xl font-bold text-white">ZTube</h1>
      </Link>

      <nav className="flex flex-col gap-1 mb-8">
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/"
        >
          <House size={20} />
          <span className="text-sm font-medium">Home</span>
        </Link>
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/shorts")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/shorts"
        >
          <SquarePlay size={20} />
          <span className="text-sm font-medium">Shorts</span>
        </Link>
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/subscriptions")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/subscriptions"
        >
          <TvMinimalPlay size={20} />
          <span className="text-sm font-medium">Subscriptions</span>
        </Link>
      </nav>

      <hr className="border-[var(--surface-color)] my-4" />

      <nav className="flex flex-col gap-1 mb-8">
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/library")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/library"
        >
          <ListVideo size={20} />
          <span className="text-sm font-medium">Library</span>
        </Link>
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/history")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/history"
        >
          <History size={20} />
          <span className="text-sm font-medium">History</span>
        </Link>
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/your-videos")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/your-videos"
        >
          <FilePlay size={20} />
          <span className="text-sm font-medium">Your videos</span>
        </Link>
        <Link
          className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive("/watch-later")
              ? "bg-[var(--primary-color)] text-white shadow-lg"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white"
          }`}
          href="/watch-later"
        >
          <Clock5 size={20} />
          <span className="text-sm font-medium">Watch later</span>
        </Link>
      </nav>

      <hr className="border-[var(--surface-color)] my-4" />

      <nav className="flex flex-col gap-1">
        <Link
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white transition-all duration-200"
          href="/settings"
        >
          <Settings size={20} />
          <span className="text-sm font-medium">Settings</span>
        </Link>
        <Link
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white transition-all duration-200"
          href="/help"
        >
          <HelpCircle size={20} />
          <span className="text-sm font-medium">Help</span>
        </Link>
        <Link
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface-color)] hover:text-white transition-all duration-200"
          href="/profile"
        >
          <User size={20} />
          <span className="text-sm font-medium">Profile</span>
        </Link>
      </nav>
    </aside>
  );
}
