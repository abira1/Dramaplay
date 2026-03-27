import React from 'react';
import { RefreshCwIcon } from 'lucide-react';
import { Slider } from '../components/ui/Slider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { MovieCard } from '../components/ui/MovieCard';
import { homeSectionsList } from '../data/content';
import { useSectionData } from '../hooks/useSectionData';
interface HomePageProps {
  onMovieClick: (id: number, imdbId?: string) => void;
}
function HomeSection({
  section,
  onMovieClick



}: {section: string;onMovieClick: (id: number, imdbId?: string) => void;}) {
  const { items, isLoading, error, retry } = useSectionData(section);
  const renderSkeletons = () =>
  Array.from({
    length: 6
  }).map((_, i) =>
  <div key={i} className="w-full">
        <div className="w-full aspect-[9/13] rounded-lg bg-[#1c1e24] animate-pulse shadow-md" />
        <div className="h-3 bg-[#1c1e24] rounded mt-2 w-3/4 mx-auto animate-pulse" />
      </div>
  );
  return (
    <div>
      <SectionHeader title={section} />
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 px-3 pb-5 max-w-[1200px] mx-auto">
        {isLoading ?
        renderSkeletons() :
        error || items.length === 0 ?
        <div className="col-span-3 md:col-span-6 flex flex-col items-center justify-center py-8 gap-3">
            <span className="text-[#555] text-sm">
              {error || 'No results found'}
            </span>
            {error &&
          <button
            onClick={retry}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#1a1a1a] border border-[#333] rounded-full text-xs font-bold text-[#888] hover:text-white hover:border-[var(--theme-color)] transition-colors active:scale-95">

                <RefreshCwIcon size={12} />
                Retry
              </button>
          }
          </div> :

        items.
        slice(0, 12).
        map((item) =>
        <MovieCard key={item.id} item={item} onClick={onMovieClick} />
        )
        }
      </div>
    </div>);

}
export function HomePage({ onMovieClick }: HomePageProps) {
  return (
    <div className="pb-20">
      <Slider onItemClick={onMovieClick} />

      {homeSectionsList.map((section) =>
      <HomeSection
        key={section}
        section={section}
        onMovieClick={onMovieClick} />

      )}
    </div>);

}