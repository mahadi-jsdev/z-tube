"use client";

import Link from "next/link";
import { FolderUp, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import SearchSuggestions from "@/components/SearchSuggestions";
import { searchVideos, Video } from "@/lib/data";

export default function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<Video[]>([]);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
      setShowSuggestions(false);
    }
  };

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim().length > 0) {
      const suggestions = await searchVideos(query.trim());
      setFilteredSuggestions(suggestions.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setFilteredSuggestions([]);
    }
  };

  const handleSelectSuggestion = (suggestionTitle: string) => {
    setSearchQuery(suggestionTitle);
    setShowSuggestions(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(event.target as Node)
    ) {
      setShowSuggestions(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 bg-[var(--background-color)] z-10 p-4 flex items-center justify-between border-b border-[var(--surface-color)]">
      <div
        className="flex-1 max-w-2xl mx-auto relative"
        ref={searchContainerRef}
      >
        <form onSubmit={handleSearch} className="flex">
          <input
            type="search"
            placeholder="Search videos, channels, and more..."
            value={searchQuery}
            onChange={handleInputChange}
            onFocus={() =>
              searchQuery.trim().length > 0 &&
              filteredSuggestions.length > 0 &&
              setShowSuggestions(true)
            }
            className="flex-grow bg-[#222222] border border-r-0 border-[var(--surface-color)] rounded-l-full px-6 py-3 text-white placeholder:text-[var(--text-secondary)] !outline-none  transition-colors"
          />
          <button
            type="submit"
            className="bg-[#222222] border  border-l-2 border-l-gray-800 border-[var(--surface-color)] rounded-r-full px-6 hover:bg-[var(--surface-color)] transition-colors flex items-center justify-center"
          >
            <Search size={20} />
          </button>
        </form>
        {showSuggestions && (
          <SearchSuggestions
            query={searchQuery}
            suggestions={filteredSuggestions}
            onSelectSuggestion={handleSelectSuggestion}
            onHide={() => setShowSuggestions(false)}
          />
        )}
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/upload"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--primary-color)] text-white  transition-colors"
        >
          <FolderUp size={20} />
        </Link>
        <Link href="/profile">
          <picture>
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
              alt="Profile"
              className="h-8 w-8 rounded-full border-2 border-[var(--primary-color)]"
            />
          </picture>
        </Link>
      </div>
    </header>
  );
}

