import Link from "next/link";
import { Search } from "lucide-react";
import { Video } from "@/lib/data";

interface SearchSuggestionsProps {
  query: string;
  suggestions: Video[];
  onSelectSuggestion: (suggestion: string) => void;
  onHide: () => void;
}

export default function SearchSuggestions({
  query,
  suggestions,
  onSelectSuggestion,
  onHide,
}: SearchSuggestionsProps) {
  if (!query || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="absolute top-full rounded-lg left-0 right-0 bg-[#222222] border border-[var(--surface-color)] rounded-b-lg shadow-lg z-20 max-h-60 overflow-y-auto">
      {suggestions.map((suggestion) => (
        <Link
          key={suggestion.id}
          href={`/video/${suggestion.slug}`}
          onClick={() => {
            onSelectSuggestion(suggestion.title);
            onHide();
          }}
          className="flex items-center gap-3 px-6 py-3 text-white hover:bg-[var(--surface-color)] cursor-pointer"
        >
          <Search size={16} className="text-[var(--text-secondary)]" />
          <span className="text-sm">{suggestion.title}</span>
        </Link>
      ))}
    </div>
  );
}
