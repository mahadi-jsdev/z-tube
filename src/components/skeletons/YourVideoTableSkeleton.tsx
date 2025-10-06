import React from 'react';

export default function YourVideoTableSkeleton() {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--surface-color)] animate-pulse">
      <table className="min-w-full divide-y divide-[var(--surface-color)]">
        <thead className="bg-[var(--surface-color)]">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Video
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Views
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              Uploaded
            </th>
            <th scope="col" className="relative px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="bg-[var(--background-color)] divide-y divide-[var(--surface-color)]">
          {[...Array(5)].map((_, i) => (
            <tr key={i} className="hover:bg-[#1a1a1a] transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-16 w-28 bg-gray-700 rounded-md" />
                  <div className="ml-4 space-y-2">
                    <div className="h-4 bg-gray-700 rounded w-40" />
                    <div className="h-3 bg-gray-700 rounded w-24" />
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="h-4 bg-gray-700 rounded w-16" />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="h-4 bg-gray-700 rounded w-20" />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className="flex items-center justify-end gap-4">
                  <div className="size-5 bg-gray-700 rounded-full" />
                  <div className="size-5 bg-gray-700 rounded-full" />
                  <div className="size-5 bg-gray-700 rounded-full" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}