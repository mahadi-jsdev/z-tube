import React from 'react';

export default function ProfileHeaderSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-48 w-full bg-gray-700 md:h-64" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-16 flex items-end gap-6 sm:-mt-20">
          <div className="h-32 w-32 shrink-0 rounded-full border-4 border-gray-900 bg-gray-700 sm:h-40 sm:w-40" />
          <div className="pb-4 space-y-2">
            <div className="h-6 bg-gray-700 rounded w-48" />
            <div className="h-4 bg-gray-700 rounded w-64" />
          </div>
        </div>
        <div className="mt-6 border-b border-gray-800">
          <nav className="-mb-px flex space-x-8">
            <div className="h-8 bg-gray-700 rounded w-20" />
            <div className="h-8 bg-gray-700 rounded w-24" />
            <div className="h-8 bg-gray-700 rounded w-16" />
          </nav>
        </div>
      </div>
    </div>
  );
}