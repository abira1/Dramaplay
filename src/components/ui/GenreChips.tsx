import React from 'react';
interface GenreChipsProps {
  genres: string[];
  activeGenre: string | null;
  onSelect: (genre: string) => void;
}
export function GenreChips({ genres, activeGenre, onSelect }: GenreChipsProps) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-1 sm:gap-1.5 md:gap-2.5 px-3 sm:px-4 pb-3 sm:pb-4 max-w-[600px] mx-auto">
      {genres.map((genre) =>
      <div
        key={genre}
        onClick={() => onSelect(genre)}
        className={`
            bg-[#1f1f1f] text-white py-1.5 sm:py-2 px-0.5 sm:px-1 text-center rounded text-[10px] sm:text-[11px] md:text-[13px] font-medium cursor-pointer transition-all duration-200 tracking-wide border border-[#333] shadow-sm truncate
            active:scale-95
            ${activeGenre === genre ? '!bg-[var(--theme-color)] !text-black font-bold !border-white shadow-[0_4px_10px_rgba(243,156,18,0.3)]' : ''}
          `}>

          {genre}
        </div>
      )}
    </div>);

}