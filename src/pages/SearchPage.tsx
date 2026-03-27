import React, { useEffect } from 'react';
import { WifiOffIcon } from 'lucide-react';
import { MovieCard } from '../components/ui/MovieCard';
import { useApiSearch } from '../hooks/useApiSearch';
interface SearchPageProps {
  query: string;
  onMovieClick: (id: number, imdbId?: string) => void;
}
export function SearchPage({ query, onMovieClick }: SearchPageProps) {
  const { results, isLoading, error, search, hasSearched } = useApiSearch();
  useEffect(() => {
    search(query);
  }, [query, search]);
  const renderSkeletons = () => {
    return Array.from({
      length: 6
    }).map((_, i) =>
    <div key={i} className="w-full">
        <div className="w-full aspect-[9/13] rounded-lg bg-[#1c1e24] animate-pulse shadow-md"></div>
        <div className="h-3 bg-[#1c1e24] rounded mt-2 w-3/4 mx-auto animate-pulse"></div>
      </div>
    );
  };
  return (
    <div className="py-4 pb-20 max-w-[1200px] mx-auto min-h-[70vh] flex flex-col">
      <div className="text-xl font-bold my-2.5 mb-5 text-[var(--theme-color)] px-4">
        Search results for: "{query}"
      </div>

      {error &&
      <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs px-3 py-2 rounded-lg mx-3 mb-4 flex items-center gap-2">
          <WifiOffIcon size={14} />
          {error}
        </div>
      }

      {isLoading ?
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 px-3 pb-5 max-w-[1200px] mx-auto w-full">
          {renderSkeletons()}
        </div> :
      hasSearched && results.length === 0 ?
      <div className="text-center py-20 px-5 text-[#888] text-xl font-bold leading-relaxed flex flex-col items-center justify-center flex-grow">
          😕 No matches found
          <span className="block text-base font-normal text-[#aaa] mt-4">
            try different keywords
          </span>
        </div> :

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 px-3 pb-5 max-w-[1200px] mx-auto w-full">
          {results.map((item) =>
        <MovieCard
          key={item.id}
          item={item}
          onClick={() => onMovieClick(item.id, item.imdbId)} />

        )}
        </div>
      }

      {results.length > 0 && !isLoading &&
      <div className="text-center text-[10px] text-[#555] mt-auto pt-8 pb-4">
          Powered by OMDb API
        </div>
      }
    </div>);

}