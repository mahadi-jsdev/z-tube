import React from 'react';

export default function VideoCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      <div className="relative">
        <div className="w-full object-cover aspect-video rounded-xl bg-gray-700" />
      </div>
      <div className="flex gap-3">
        <div className="w-9 h-9 rounded-full mt-1 bg-gray-700 flex-shrink-0" />
        <div className="flex-1 min-w-0 space-y-2">
          <div className="h-4 bg-gray-700 rounded w-3/4" />
          <div className="h-3 bg-gray-700 rounded w-1/2" />
          <div className="h-3 bg-gray-700 rounded w-2/3" />
        </div>
      </div>
    </div>
  );
}