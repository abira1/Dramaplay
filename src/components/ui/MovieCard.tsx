import React, { useState, lazy } from 'react';
import { StarIcon, FilmIcon, TvIcon } from 'lucide-react';
import { ContentItem } from '../../types';
interface MovieCardProps {
  item: ContentItem | any;
  onClick: (id: number, imdbId?: string) => void;
}
export function MovieCard({ item, onClick }: MovieCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const isSeries = item.type === 'Series';
  const hasRating = item.rating && item.rating > 0;
  const ratingDisplay =
  typeof item.rating === 'number' ? item.rating.toFixed(1) : item.rating;
  return (
    <div
      className="w-full cursor-pointer"
      onClick={() => onClick(item.id, item.imdbId)}>

      <div className="relative w-full aspect-[9/13] rounded-[10px] overflow-hidden bg-[#1c1e24] shadow-[0_4px_8px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]">
        {!imgLoaded && !imgError &&
        <div className="absolute inset-0 bg-[#1c1e24] animate-pulse z-[1]" />
        }

        {!imgError ?
        <img
          src={item.poster}
          alt={item.title}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`} /> :


        <div className="w-full h-full flex flex-col items-center justify-center bg-[#1c1e24] text-[#444] gap-2">
            {isSeries ? <TvIcon size={24} /> : <FilmIcon size={24} />}
            <span className="text-[9px] font-medium text-center px-2 leading-tight">
              {item.title}
            </span>
          </div>
        }

        <div className="absolute top-0 right-0 bg-[var(--theme-color)] text-white text-[6px] font-bold px-[5px] py-[2px] rounded-bl-[6px] z-[5] tracking-[0.5px] uppercase">
          {item.type}
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none z-[5]" />

        <div
          className="absolute bottom-[8px] left-0 w-full flex justify-between items-center text-[9px] text-white z-[6] px-[10px] font-medium"
          style={{
            textShadow: '0 2px 6px rgba(0,0,0,0.95)'
          }}>

          <span className="font-semibold">{item.year}</span>

          {hasRating &&
          <div className="flex items-center gap-[3px] font-semibold">
              <StarIcon
              size={10}
              className="text-[var(--theme-color)] fill-[var(--theme-color)]" />

              <span>{ratingDisplay}</span>
            </div>
          }
        </div>
      </div>

      <div className="text-[11px] mt-2 text-[var(--card-text)] text-center font-medium leading-snug line-clamp-2 px-0.5 break-words">
        {item.title}
      </div>
    </div>);

}