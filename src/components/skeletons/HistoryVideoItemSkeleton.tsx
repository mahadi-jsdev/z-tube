import React from 'react';

export default function HistoryVideoItemSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg animate-pulse">
      <div className="shrink-0">
        <div className="w-full sm:w-64 object-cover aspect-video rounded-md bg-gray-700" />
      </div>
      <div className="flex-1 flex flex-col space-y-2">
        <div className="h-5 bg-gray-700 rounded w-full" />
        <div className="h-4 bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-700 rounded w-1/2" />
      </div>
    </div>
  );
}