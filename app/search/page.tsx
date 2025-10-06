import SearchVideoItemSkeleton from "@/components/skeletons/SearchVideoItemSkeleton";
import { searchVideos, Video } from "@/lib/data";
import Link from "next/link";

export default async function Search(props: {
  searchParams: {
    query: string;
  };
}) {
  const { query } = props.searchParams;

  const filteredResults: Video[] = query
    ? await searchVideos(query)
    : await searchVideos("");

  return (
    <div className="overflow-y-auto p-4">
      <div className="border-b border-neutral-800 pb-4">
        <h2 className="text-xl font-bold text-white mb-4 flex gap-6">
          Filters{" "}
          <span className="text-gray-600 font-normal italic">
            Looking for{" "}
            <span className="text-gray-400">&quot;{query || "all"}&quot;</span>
          </span>
        </h2>
        <div className="flex gap-3 flex-wrap">
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">All</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">Last hour</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">Today</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">This week</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">
              Under 4 minutes
            </p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">4-20 minutes</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">Video</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-neutral-800 px-4 text-white hover:bg-neutral-700">
            <p className="text-sm font-medium leading-normal">Channel</p>
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {filteredResults.length > 0
          ? filteredResults.map((result) => (
              <div key={result.id} className="flex flex-col md:flex-row gap-4">
                <Link className="shrink-0" href={`/video/${result.slug}`}>
                  <div
                    className="bg-center bg-no-repeat aspect-video bg-cover rounded-md h-48 w-full md:w-80"
                    style={{
                      backgroundImage: `url("${
                        result.thumbnail_url ||
                        "https://via.placeholder.com/320x180"
                      }")`,
                    }}
                  />
                </Link>
                <div className="flex flex-col">
                  <Link
                    className="text-lg font-medium text-white hover:underline"
                    href={`/video/${result.slug}`}
                  >
                    {result.title}
                  </Link>
                  <p className="text-sm text-neutral-400">
                    {result.views?.toLocaleString()} views
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <div
                      className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8"
                      style={{
                        backgroundImage: `url("${
                          result.profiles?.avatar_url ||
                          "https://via.placeholder.com/40"
                        }")`,
                      }}
                    />
                    <p className="text-sm text-neutral-400">
                      {result.profiles?.username || "Unknown Channel"}
                    </p>
                  </div>
                  <p className="text-sm text-neutral-400 mt-2 line-clamp-2">
                    {result.description}
                  </p>
                </div>
              </div>
            ))
          : [...Array(3)].map((_, i) => <SearchVideoItemSkeleton key={i} />)}
      </div>
    </div>
  );
}
