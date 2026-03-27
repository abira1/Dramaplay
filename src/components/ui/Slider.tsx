import React, { useCallback, useEffect, useState, useRef, lazy } from 'react';
import { PlayIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { ContentItem } from '../../types';
import { fetchTrending, isMediaAvailable } from '../../services/api';
interface SliderProps {
  onItemClick: (id: number, imdbId?: string) => void;
}
export function Slider({ onItemClick }: SliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [items, setItems] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [autoSlideKey, setAutoSlideKey] = useState(0);
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const results = await fetchTrending();
        if (!cancelled && results.length > 0) {
          const filtered = results.
          filter(isMediaAvailable).
          filter((item) => !item.poster.includes('picsum.photos')).
          slice(0, 10);
          setItems(filtered.length > 0 ? filtered : results.slice(0, 10));
        }
      } catch (err) {
        console.error('Slider fetch error:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    if (items.length === 0) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [items.length, autoSlideKey]);
  const resetTimer = useCallback(() => setAutoSlideKey((k) => k + 1), []);
  const goTo = useCallback(
    (index: number) => {
      setCurrentIndex(index);
      resetTimer();
    },
    [resetTimer]
  );
  const goNext = useCallback(() => {
    if (items.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % items.length);
    resetTimer();
  }, [items.length, resetTimer]);
  const goPrev = useCallback(() => {
    if (items.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    resetTimer();
  }, [items.length, resetTimer]);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    if (timerRef.current) clearInterval(timerRef.current);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    } else {
      resetTimer();
    }
  };
  if (isLoading) {
    return (
      <div className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] overflow-hidden my-2 sm:my-2.5 mx-auto max-w-[1200px] px-2 sm:px-3">
        <div className="w-full h-full rounded-2xl bg-[#111820] animate-pulse flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full border-2 border-[var(--theme-color)]/30 border-t-[var(--theme-color)] animate-spin" />
            <span className="text-[#555] text-xs">Loading trending...</span>
          </div>
        </div>
      </div>);

  }
  if (items.length === 0) return null;
  return (
    <div
      className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] overflow-hidden my-2 sm:my-2.5 mx-auto max-w-[1200px]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}>

      <div
        className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`
        }}>

        {items.map((item, i) =>
        <div
          key={item.id}
          className="min-w-full px-2 sm:px-3 relative h-full cursor-pointer"
          onClick={() => onItemClick(item.id, item.imdbId)}>

            <div className="absolute inset-0 mx-2 sm:mx-3 rounded-2xl overflow-hidden bg-[#0f1923]">
              <img
              src={item.banner || item.poster}
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-top opacity-80"
              loading={i < 2 ? 'eager' : 'lazy'} />

              <div
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(to right, #0f1923 0%, #0f1923ee 25%, #0f1923bb 45%, #0f192366 65%, transparent 100%)'
              }} />

              <div
              className="absolute bottom-0 left-0 right-0 h-16"
              style={{
                background:
                'linear-gradient(to top, #0f1923ee 0%, transparent 100%)'
              }} />

              <div
              className="absolute top-0 left-0 right-0 h-12"
              style={{
                background:
                'linear-gradient(to bottom, #0f192388 0%, transparent 100%)'
              }} />

            </div>

            <div className="relative h-full flex items-center px-5 sm:px-8 md:px-12 gap-4 sm:gap-6 z-10">
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
                  <span className="bg-[var(--theme-color)] text-black text-[8px] sm:text-[9px] font-extrabold px-2.5 sm:px-3 py-1 rounded-md uppercase tracking-wider">
                    {item.type}
                  </span>
                  <span className="text-white/50 text-[11px] sm:text-xs font-medium">
                    {item.year}
                  </span>
                </div>
                <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-bold leading-tight mb-3 sm:mb-4 line-clamp-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  {item.title}
                </h2>
                <button
                className="flex items-center gap-2 bg-[var(--theme-color)] text-black w-fit px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-bold transition-all duration-200 active:scale-95 shadow-[0_4px_20px_rgba(243,156,18,0.35)] hover:shadow-[0_6px_25px_rgba(243,156,18,0.45)]"
                onClick={(e) => {
                  e.stopPropagation();
                  onItemClick(item.id, item.imdbId);
                }}>

                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-black/20 rounded-full flex items-center justify-center">
                    <PlayIcon size={10} className="fill-black ml-[1px]" />
                  </div>
                  Watch Now
                </button>
              </div>

              <div className="shrink-0 w-[85px] sm:w-[105px] md:w-[130px] self-center">
                <div className="relative">
                  <img
                  src={item.poster}
                  alt={item.title}
                  className="w-full aspect-[2/3] object-cover rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)] border border-white/10"
                  loading={i < 2 ? 'eager' : 'lazy'} />

                  <div className="absolute -inset-2 -z-10 rounded-2xl bg-[var(--theme-color)]/10 blur-xl" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/30 backdrop-blur-sm rounded-full items-center justify-center text-white/60 hover:text-white hover:bg-black/50 transition-all z-20 border border-white/10">

        <ChevronLeftIcon size={18} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/30 backdrop-blur-sm rounded-full items-center justify-center text-white/60 hover:text-white hover:bg-black/50 transition-all z-20 border border-white/10">

        <ChevronRightIcon size={18} />
      </button>

      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 hidden sm:flex gap-2 z-20">
        {items.map((_, i) =>
        <button
          key={i}
          onClick={(e) => {
            e.stopPropagation();
            goTo(i);
          }}
          className={`rounded-full transition-all duration-300 ${i === currentIndex ? 'w-4 sm:w-7 h-[5px] sm:h-2 bg-[var(--theme-color)] shadow-[0_0_8px_rgba(243,156,18,0.4)]' : 'w-[5px] sm:w-2 h-[5px] sm:h-2 bg-white/25 hover:bg-white/40'}`} />

        )}
      </div>
    </div>);

}