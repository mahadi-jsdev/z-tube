import React from 'react';

export default function VideoPageSkeleton() {
  return (
    <div className="overflow-y-auto p-4 animate-pulse">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          {/* Video Player Area */}
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-800" />

          {/* Video Title and Actions */}
          <div className="mt-6 space-y-4">
            <div className="h-8 bg-gray-700 rounded w-3/4" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-gray-700" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-32" />
                  <div className="h-3 bg-gray-700 rounded w-24" />
                </div>
                <div className="h-10 w-28 rounded-full bg-gray-700" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-10 w-24 rounded-full bg-gray-700" />
                <div className="h-10 w-24 rounded-full bg-gray-700" />
              </div>
            </div>
          </div>

          {/* Description Box */}
          <div className="mt-6 p-4 bg-[var(--surface-color)] rounded-lg space-y-2">
            <div className="h-4 bg-gray-700 rounded w-1/2" />
            <div className="h-4 bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-700 rounded w-5/6" />
          </div>

          {/* Comments Section */}
          <div className="mt-6">
            <div className="h-6 bg-gray-700 rounded w-40 mb-4" />
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  <div className="size-10 rounded-full bg-gray-700 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-700 rounded w-1/3" />
                    <div className="h-4 bg-gray-700 rounded w-full" />
                    <div className="h-3 bg-gray-700 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Videos Sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="h-6 bg-gray-700 rounded w-32 mb-4" />
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg p-2">
              <div className="shrink-0">
                <div className="bg-gray-700 aspect-video rounded-md w-40" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="h-4 bg-gray-700 rounded w-full" />
                <div className="h-3 bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-700 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}