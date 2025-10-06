import React from 'react';

export default function SearchVideoItemSkeleton() {
  return (
    <div className="flex flex-col md:flex-row gap-4 animate-pulse">
      <div className="shrink-0">
        <div className="bg-gray-700 aspect-video rounded-md h-48 w-full md:w-80" />
      </div>
      <div className="flex flex-col space-y-2 flex-1">
        <div className="h-5 bg-gray-700 rounded w-full" />
        <div className="h-4 bg-gray-700 rounded w-1/2" />
        <div className="flex items-center gap-2 mt-4">
          <div className="bg-gray-700 rounded-full size-8" />
          <div className="h-4 bg-gray-700 rounded w-1/4" />
        </div>
        <div className="h-4 bg-gray-700 rounded w-full" />
        <div className="h-4 bg-gray-700 rounded w-5/6" />
      </div>
    </div>
  );
}