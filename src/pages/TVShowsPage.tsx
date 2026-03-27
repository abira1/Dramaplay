import React from 'react';
import { MovieCard } from '../components/ui/MovieCard';
import { useGenreData } from '../hooks/useSectionData';
interface TVShowsPageProps {
  onMovieClick: (id: number, imdbId?: string) => void;
}
export function TVShowsPage({ onMovieClick }: TVShowsPageProps) {
  const { items: tvshows, isLoading } = useGenreData('tv show', 'series');
  const renderSkeletons = () =>
  Array.from({
    length: 12
  }).map((_, i) =>
  <div key={i} className="w-full">
        <div className="w-full aspect-[9/13] rounded-lg bg-[#1c1e24] animate-pulse shadow-md"></div>
        <div className="h-3 bg-[#1c1e24] rounded mt-2 w-3/4 mx-auto animate-pulse"></div>
      </div>
  );
  return (
    <div className="py-4 pb-20 max-w-[1200px] mx-auto">
      <div className="text-2xl font-extrabold my-4 text-[var(--theme-color)] px-4 tracking-wide">
        TV Shows
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 px-3 pb-5 max-w-[1200px] mx-auto">
        {isLoading ?
        renderSkeletons() :
        tvshows.length === 0 ?
        <div className="col-span-3 md:col-span-6 text-center py-20 text-[#888] text-xl font-bold">
            No TV shows found
          </div> :

        tvshows.map((item) =>
        <MovieCard key={item.id} item={item} onClick={onMovieClick} />
        )
        }
      </div>
    </div>);

}