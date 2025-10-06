import React from "react";

export default function ProfilePlaylistSkeleton() {
  return (
    <div className="group animate-pulse">
      <div className="aspect-h-9 aspect-w-16 w-full overflow-hidden rounded-lg bg-gray-700 relative">
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center" />
      </div>
      <div className="mt-2 h-4 bg-gray-700 rounded w-3/4" />
      <div className="mt-1 h-3 bg-gray-700 rounded w-1/2" />
    </div>
  );
}

