import React from 'react';
import { MovieCard } from '../components/ui/MovieCard';
import { ContentItem } from '../types';
interface WatchlistPageProps {
  watchlist: ContentItem[];
  onMovieClick: (id: number, imdbId?: string) => void;
}
export function WatchlistPage({ watchlist, onMovieClick }: WatchlistPageProps) {
  return (
    <div className="py-4 pb-20 max-w-[1200px] mx-auto min-h-[70vh]">
      <div className="text-2xl font-extrabold my-4 text-[var(--theme-color)] px-4 tracking-wide">
        My Watchlist
      </div>

      {watchlist.length > 0 ?
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 px-3 pb-5 max-w-[1200px] mx-auto">
          {watchlist.map((item) =>
        <MovieCard key={item.id} item={item} onClick={onMovieClick} />
        )}
        </div> :

      <div className="text-center py-20 px-5 text-[#888] text-xl font-bold leading-relaxed flex flex-col items-center justify-center">
          Your watchlist is empty
          <span className="block text-base font-normal text-[#aaa] mt-4">
            Start adding your favorite dramas now 🍿
          </span>
        </div>
      }
    </div>);

}