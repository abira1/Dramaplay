import React, { useEffect, useMemo, useState, Suspense } from 'react';
import { FilterChips } from '../components/ui/FilterChips';
import { MovieCard } from '../components/ui/MovieCard';
import { sortOptions, countries, libraryGenres, years } from '../data/content';
import { FilterState, ContentItem } from '../types';
import {
  searchMovies,
  transformSearchResult,
  isMediaAvailable } from
'../services/api';
import { getAllContentsFromFirebase } from '../services/firebase';
interface LibraryPageProps {
  onMovieClick: (id: number, imdbId?: string) => void;
}
// TMDB genre ID mapping for library filters
const GENRE_IDS: Record<string, number> = {
  Action: 28,
  Adventure: 12,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Emotional: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Mystery: 9648,
  Romance: 10749,
  Revenge: 28,
  'School/College': 18,
  'Sci-Fi': 878,
  Suspense: 53,
  Thriller: 53
};
// Country to language code mapping
const COUNTRY_LANG: Record<string, string> = {
  'South Korea': 'ko',
  Japan: 'ja',
  China: 'zh',
  India: 'hi',
  Thailand: 'th',
  Turkey: 'tr',
  Spain: 'es',
  France: 'fr',
  Indonesia: 'id',
  Philippines: 'tl',
  Malaysia: 'ms',
  Vietnam: 'vi',
  Bangladesh: 'bn',
  Pakistan: 'ur',
  USA: 'en',
  UK: 'en',
  Canada: 'en',
  Australia: 'en',
  Taiwan: 'zh'
};
export function LibraryPage({ onMovieClick }: LibraryPageProps) {
  const [filters, setFilters] = useState<FilterState>({
    sort: 'Top Rated',
    country: 'All Regions',
    genre: 'All Genres',
    year: 'All Time Periods'
  });
  const [allItems, setAllItems] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    // Build TMDB discover URL params
    const params: Record<string, string> = {};
    // Sort
    if (filters.sort === 'Top Rated') params.sort_by = 'vote_average.desc';else
    if (filters.sort === 'Newest')
    params.sort_by = 'primary_release_date.desc';else
    if (filters.sort === 'Oldest')
    params.sort_by = 'primary_release_date.asc';else
    if (filters.sort === 'Trending') params.sort_by = 'popularity.desc';else
    params.sort_by = 'popularity.desc';
    // Ensure quality results for top rated
    if (filters.sort === 'Top Rated') {
      params['vote_count.gte'] = '200';
    }
    // Genre
    if (filters.genre !== 'All Genres') {
      const genreId = GENRE_IDS[filters.genre];
      if (genreId) params.with_genres = String(genreId);
    }
    // Year
    if (filters.year !== 'All Time Periods') {
      params.primary_release_year = filters.year;
    }
    // Country/Language
    if (filters.country !== 'All Regions') {
      const lang = COUNTRY_LANG[filters.country];
      if (lang) params.with_original_language = lang;
    }
    // Use TMDB discover endpoint via fetch
    const url = new URL('https://api.themoviedb.org/3/discover/movie');
    url.searchParams.set('api_key', 'd639c5dc4f459a8a077b37bb36971fdc');
    for (const [k, v] of Object.entries(params)) {
      url.searchParams.set(k, v);
    }
    
    // Fetch both TMDB and Firebase content
    Promise.all([
      fetch(url.toString()).then((r) => r.json()),
      getAllContentsFromFirebase().catch(() => [])
    ])
    .then(([tmdbData, firebaseItems]) => {
      if (!cancelled) {
        const tmdbResults = transformSearchResult(tmdbData).filter(isMediaAvailable);
        
        // Convert Firebase items to ContentItem format
        const firebaseConverted = firebaseItems.map((item: any) => ({
          ...item,
          id: parseInt(item.id.replace(/[^0-9]/g, '').slice(-8)) || Math.random() * 100000,
          isFirebaseContent: true,
          isCustom: true
        }));
        
        // Combine results
        const combined = [...tmdbResults];
        firebaseConverted.forEach((item) => {
          if (!combined.some((t) => t.id === item.id)) {
            combined.push(item);
          }
        });
        
        setAllItems(combined);
        setIsLoading(false);
      }
    }).
    catch(() => {
      if (!cancelled) {
        setAllItems([]);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [filters.sort, filters.genre, filters.year, filters.country]);
  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value
    }));
  };
  const renderSkeletons = () =>
  Array.from({
    length: 12
  }).map((_, i) =>
  <div key={i} className="w-full">
        <div className="w-full aspect-[9/13] rounded-[10px] bg-[#1c1e24] animate-pulse shadow-md" />
        <div className="h-3 bg-[#1c1e24] rounded mt-2 w-3/4 mx-auto animate-pulse" />
      </div>
  );
  return (
    <div className="py-[15px] pb-20 max-w-[1200px] mx-auto w-full">
      <div className="text-2xl font-extrabold my-[15px] mb-5 text-[var(--theme-color)] pl-[15px] tracking-wide">
        Library
      </div>

      <div className="mb-[25px] w-full">
        <FilterChips
          options={sortOptions}
          activeOption={filters.sort}
          onSelect={(v) => updateFilter('sort', v)} />

        <FilterChips
          options={countries}
          activeOption={filters.country}
          onSelect={(v) => updateFilter('country', v)} />

        <FilterChips
          options={libraryGenres}
          activeOption={filters.genre}
          onSelect={(v) => updateFilter('genre', v)} />

        <FilterChips
          options={years}
          activeOption={filters.year}
          onSelect={(v) => updateFilter('year', v)} />

      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-[15px] px-3 md:px-5 pb-5 max-w-[1200px] mx-auto w-full box-border">
        {isLoading ?
        renderSkeletons() :
        allItems.length > 0 ?
        allItems.map((item) =>
        <MovieCard key={item.id} item={item} onClick={onMovieClick} />
        ) :

        <div className="col-span-3 md:col-span-6 text-center py-20 text-[#888] text-xl font-bold">
            No results found.
          </div>
        }
      </div>
    </div>);

}