import Link from "next/link";
import { Pencil, Trash2, Eye } from "lucide-react";
import { Video } from "@/lib/data";

interface YourVideoTableProps {
  videos: Video[];
}

export default function YourVideoTable({ videos }: YourVideoTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--surface-color)]">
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
          {videos.map((video) => (
            <tr key={video.id} className="hover:bg-[#1a1a1a] transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-16 w-28">
                    <img className="h-16 w-28 rounded-md object-cover" src={video.thumbnail_url || "https://via.placeholder.com/112x64"} alt={video.title} />
                  </div>
                  <div className="ml-4">
                    <Link href={`/video/${video.slug}`} className="text-sm font-medium text-white hover:text-[var(--primary-color)] line-clamp-2">
                      {video.title}
                    </Link>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {video.views?.toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                {new Date(video.created_at).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex items-center justify-end gap-4">
                  <button className="text-gray-400 hover:text-[var(--primary-color)]" aria-label="Edit video">
                    <Pencil size={18} />
                  </button>
                  <button className="text-gray-400 hover:text-red-500" aria-label="Delete video">
                    <Trash2 size={18} />
                  </button>
                  <Link href={`/video/${video.slug}`} className="text-gray-400 hover:text-blue-400" aria-label="View video">
                    <Eye size={18} />
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}