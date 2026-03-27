import React, { useState } from 'react';
import { GenreChips } from '../components/ui/GenreChips';
import { SectionHeader } from '../components/ui/SectionHeader';
import { MovieCard } from '../components/ui/MovieCard';
import { movieSeriesGenres } from '../data/content';
import { useGenreData } from '../hooks/useSectionData';
interface SeriesPageProps {
  onMovieClick: (id: number, imdbId?: string) => void;
}
function GenreSeriesSection({
  genre,
  onMovieClick,
  limit




}: {genre: string;onMovieClick: (id: number, imdbId?: string) => void;limit: number;}) {
  const { items, isLoading } = useGenreData(genre, 'series');
  const renderSkeletons = () =>
  Array.from({
    length: limit
  }).map((_, i) =>
  <div key={i} className="w-full">
        <div className="w-full aspect-[9/13] rounded-lg bg-[#1c1e24] animate-pulse shadow-md"></div>
        <div className="h-3 bg-[#1c1e24] rounded mt-2 w-3/4 mx-auto animate-pulse"></div>
      </div>
  );
  return (
    <div>
      <SectionHeader title={`${genre} Series`} />
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 px-3 pb-5 max-w-[1200px] mx-auto">
        {isLoading ?
        renderSkeletons() :
        items.length === 0 ?
        <div className="col-span-3 md:col-span-6 text-center py-6 text-[#555] text-sm">
            No series found
          </div> :

        items.
        slice(0, limit).
        map((item) =>
        <MovieCard key={item.id} item={item} onClick={onMovieClick} />
        )
        }
      </div>
    </div>);

}
export function SeriesPage({ onMovieClick }: SeriesPageProps) {
  const [activeGenre, setActiveGenre] = useState<string | null>(null);
  const genresToShow = activeGenre ? [activeGenre] : movieSeriesGenres;
  return (
    <div className="py-4 pb-20 max-w-[1200px] mx-auto">
      <div className="text-2xl font-extrabold my-4 text-[var(--theme-color)] px-4 tracking-wide">
        Series
      </div>

      <GenreChips
        genres={movieSeriesGenres}
        activeGenre={activeGenre}
        onSelect={(g) => setActiveGenre(g === activeGenre ? null : g)} />


      {genresToShow.map((genre) =>
      <GenreSeriesSection
        key={genre}
        genre={genre}
        onMovieClick={onMovieClick}
        limit={activeGenre ? 12 : 6} />

      )}
    </div>);

}