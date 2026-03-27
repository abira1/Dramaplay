import { ContentItem } from '../types';
import { getAllContentsFromFirebase } from './firebase';

// Firebase content cache
let firebaseContentCache: ContentItem[] = [];
let firebaseContentCacheTime = 0;
const FIREBASE_CACHE_TTL = 60 * 1000; // 1 minute

/**
 * Get Firebase content (with local cache to avoid excessive reads)
 */
async function getFirebaseContent(): Promise<ContentItem[]> {
  const now = Date.now();
  if (firebaseContentCache.length > 0 && now - firebaseContentCacheTime < FIREBASE_CACHE_TTL) {
    return firebaseContentCache;
  }

  try {
    const firebaseItems = await getAllContentsFromFirebase();
    // Convert Firebase items to ContentItem format
    const converted = firebaseItems.map((item: any) => ({
      ...item,
      id: parseInt(item.id.replace(/[^0-9]/g, '').slice(-8)) || Math.random() * 100000,
      isFirebaseContent: true,
      views: item.views || 0,
      isCustom: true
    }));
    firebaseContentCache = converted;
    firebaseContentCacheTime = now;
    return converted;
  } catch (error) {
    console.error('Failed to fetch Firebase content:', error);
    return []; // Return empty on error, don't break the app
  }
}

// TMDB API configuration
const TMDB_API_KEY = 'd639c5dc4f459a8a077b37bb36971fdc';
const TMDB_TOKEN =
'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNjM5YzVkYzRmNDU5YThhMDc3YjM3YmIzNjk3MWZkYyIsIm5iZiI6MTc3MzA5MTk3OS4yMjcsInN1YiI6IjY5YWYzYzhiZmViODU5OTI1Yzc5NGM2NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.RfajthMhjpE52We6D6C-hD8tjXyU8P0Av_lnLZ2JSrE';
const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG = 'https://image.tmdb.org/t/p';

// Image URL helpers
export function posterUrl(path: string | null, size = 'w500'): string {
  if (!path) return '';
  return `${TMDB_IMG}/${size}${path}`;
}
export function backdropUrl(path: string | null, size = 'w1280'): string {
  if (!path) return '';
  return `${TMDB_IMG}/${size}${path}`;
}

// TMDB Genre ID mapping
const GENRE_ID_MAP: Record<string, number> = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  'Sci-Fi': 878,
  'Science Fiction': 878,
  Thriller: 53,
  War: 10752,
  Western: 37,
  Emotional: 18,
  Suspense: 53,
  Biography: 36,
  Historical: 36,
  'School/College': 18,
  Revenge: 28,
  Survival: 53
};

const GENRE_NAME_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western'
};

// Language to country mapping for filtering
const LANG_COUNTRY_MAP: Record<string, string> = {
  ko: 'South Korea',
  ja: 'Japan',
  zh: 'China',
  hi: 'India',
  th: 'Thailand',
  tr: 'Turkey',
  es: 'Spain',
  fr: 'France',
  id: 'Indonesia',
  tl: 'Philippines',
  ms: 'Malaysia',
  vi: 'Vietnam',
  bn: 'Bangladesh',
  ur: 'Pakistan',
  en: 'USA',
  de: 'Germany',
  it: 'Italy',
  pt: 'Brazil'
};

// --- Persistent localStorage cache ---
const LS_CACHE_KEY = 'dp_api_cache_v2';
const LS_CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours

function loadPersistentCache(): Record<
  string,
  {data: any;timestamp: number;}>
{
  try {
    const stored = localStorage.getItem(LS_CACHE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored);
    const now = Date.now();
    const cleaned: Record<string, {data: any;timestamp: number;}> = {};
    for (const [key, entry] of Object.entries(parsed)) {
      const e = entry as {data: any;timestamp: number;};
      if (now - e.timestamp < LS_CACHE_TTL) {
        cleaned[key] = e;
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

function savePersistentCache(
cache: Record<string, {data: any;timestamp: number;}>)
{
  try {
    const entries = Object.entries(cache);
    const trimmed = entries.slice(-300);
    localStorage.setItem(
      LS_CACHE_KEY,
      JSON.stringify(Object.fromEntries(trimmed))
    );
  } catch {
    try {
      localStorage.removeItem(LS_CACHE_KEY);
    } catch {}
  }
}

let persistentStore = loadPersistentCache();
const apiCache = new Map<string, {data: any;timestamp: number;}>();
const CACHE_TTL = 60 * 60 * 1000;

for (const [key, entry] of Object.entries(persistentStore)) {
  apiCache.set(key, entry);
}

function getCached(key: string): any | null {
  const entry = apiCache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) return entry.data;
  const persistent = persistentStore[key];
  if (persistent && Date.now() - persistent.timestamp < LS_CACHE_TTL) {
    apiCache.set(key, persistent);
    return persistent.data;
  }
  apiCache.delete(key);
  return null;
}

function setCache(key: string, data: any): void {
  const entry = { data, timestamp: Date.now() };
  apiCache.set(key, entry);
  persistentStore[key] = entry;
  savePersistentCache(persistentStore);
}

// --- TMDB fetch helper with auth ---
async function tmdbFetch(
endpoint: string,
params: Record<string, string> = {})
: Promise<any> {
  const url = new URL(`${TMDB_BASE}${endpoint}`);
  url.searchParams.set('api_key', TMDB_API_KEY);
  for (const [k, v] of Object.entries(params)) {
    if (v) url.searchParams.set(k, v);
  }

  const cacheKey = url.toString();
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(url.toString(), {
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    clearTimeout(timer);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    setCache(cacheKey, data);
    return data;
  } catch (err: any) {
    clearTimeout(timer);
    if (err.name === 'AbortError') throw new Error('Request timed out');
    throw err;
  }
}

// Retry wrapper
async function tmdbFetchRetry(
endpoint: string,
params: Record<string, string> = {},
retries = 1)
: Promise<any> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await tmdbFetch(endpoint, params);
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
    }
  }
  throw new Error('All retries failed');
}

// --- Section → TMDB endpoint mapping ---
interface SectionConfig {
  endpoint: string;
  params: Record<string, string>;
}

const SECTION_QUERIES: Record<string, SectionConfig> = {
  'Trending Now 🔥': { endpoint: '/trending/movie/week', params: {} },
  'New Releases 🆕': {
    endpoint: '/discover/movie',
    params: { primary_release_year: '2025', sort_by: 'popularity.desc' }
  },
  'Korean Hits 🇰🇷': {
    endpoint: '/discover/movie',
    params: { with_original_language: 'ko', sort_by: 'popularity.desc' }
  },
  'Romance Stories 💕': {
    endpoint: '/discover/movie',
    params: { with_genres: '10749', sort_by: 'popularity.desc' }
  },
  'Action 💥': {
    endpoint: '/discover/movie',
    params: { with_genres: '28', sort_by: 'popularity.desc' }
  },
  'Fantasy ✨': {
    endpoint: '/discover/movie',
    params: { with_genres: '14', sort_by: 'popularity.desc' }
  },
  'Comedy 😂': {
    endpoint: '/discover/movie',
    params: { with_genres: '35', sort_by: 'popularity.desc' }
  },
  'Completed Series': { endpoint: '/trending/tv/week', params: {} }
};

export { SECTION_QUERIES };

// Streaming embed providers (still use IMDB IDs)
const STREAM_PROVIDERS = [
{
  name: 'VidSrc',
  movieUrl: (id: string) => `https://vidsrc.xyz/embed/movie/${id}`,
  tvUrl: (id: string, s: number, e: number) =>
  `https://vidsrc.xyz/embed/tv/${id}/${s}/${e}`
},
{
  name: 'VidSrc.to',
  movieUrl: (id: string) => `https://vidsrc.to/embed/movie/${id}`,
  tvUrl: (id: string, s: number, e: number) =>
  `https://vidsrc.to/embed/tv/${id}/${s}/${e}`
},
{
  name: '2Embed',
  movieUrl: (id: string) => `https://www.2embed.cc/embed/${id}`,
  tvUrl: (id: string, s: number, e: number) =>
  `https://www.2embed.cc/embedtv/${id}&s=${s}&e=${e}`
},
{
  name: 'NontonGo',
  movieUrl: (id: string) => `https://www.NontonGo.win/embed/movie/${id}`,
  tvUrl: (id: string, s: number, e: number) =>
  `https://www.NontonGo.win/embed/tv/${id}/${s}/${e}`
}];


export { STREAM_PROVIDERS };

// --- Transform TMDB result to ContentItem ---
function transformTmdbItem(item: any, index: number): ContentItem | null {
  const isTV = item.media_type === 'tv' || item.first_air_date !== undefined;
  const title = item.title || item.name || 'Unknown';
  const year = parseInt(
    (item.release_date || item.first_air_date || '').substring(0, 4),
    10
  );
  const poster = item.poster_path ? posterUrl(item.poster_path) : '';
  const backdrop = item.backdrop_path ? backdropUrl(item.backdrop_path) : '';
  const rating = item.vote_average ? Math.round(item.vote_average * 10) / 10 : 0;
  const genres = (item.genre_ids || []).
  map((id: number) => GENRE_NAME_MAP[id]).
  filter(Boolean);
  const lang = item.original_language || 'en';
  const country = LANG_COUNTRY_MAP[lang] || 'Unknown';

  if (!title || title === 'Unknown' || !poster) return null;
  if (!year || year <= 0 || isNaN(year)) return null;

  return {
    id: item.id || 10000 + index,
    title,
    year,
    country,
    rating,
    type: isTV ? 'Series' : 'Movie',
    genres,
    poster,
    banner: backdrop || poster,
    description: item.overview || '',
    videoUrl: '',
    views: item.popularity ? Math.round(item.popularity * 100) : 0,
    imdbId: item.imdb_id || undefined,
    actors: [],
    tmdbId: item.id
  } as ContentItem;
}

function transformTmdbResults(data: any): ContentItem[] {
  if (!data || !data.results) return [];
  return data.results.
  map((item: any, i: number) => transformTmdbItem(item, i)).
  filter((item: ContentItem | null): item is ContentItem => item !== null);
}

// --- Public API functions (same interface as before) ---

export async function searchMovies(
query: string,
page: number = 1,
type?: string,
year?: string)
: Promise<any> {
  const endpoint =
  type === 'series' ?
  '/search/tv' :
  type === 'movie' ?
  '/search/movie' :
  '/search/multi';
  const params: Record<string, string> = {
    query,
    page: String(page),
    include_adult: 'false'
  };
  if (year) params.year = year;

  return tmdbFetchRetry(endpoint, params);
}

export function transformSearchResult(data: any): ContentItem[] {
  return transformTmdbResults(data);
}

export async function getMovieDetails(tmdbIdOrImdbId: string): Promise<any> {
  // If it looks like an IMDB ID (tt...), find TMDB ID first
  if (tmdbIdOrImdbId.startsWith('tt')) {
    const findData = await tmdbFetchRetry(`/find/${tmdbIdOrImdbId}`, {
      external_source: 'imdb_id'
    });
    const movie = findData?.movie_results?.[0] || findData?.tv_results?.[0];
    if (!movie) return null;
    const mediaType = findData?.movie_results?.[0] ? 'movie' : 'tv';
    return tmdbFetchRetry(`/${mediaType}/${movie.id}`, {
      append_to_response: 'credits,external_ids'
    });
  }

  // Try movie first, then TV
  try {
    return await tmdbFetchRetry(`/movie/${tmdbIdOrImdbId}`, {
      append_to_response: 'credits,external_ids'
    });
  } catch {
    return await tmdbFetchRetry(`/tv/${tmdbIdOrImdbId}`, {
      append_to_response: 'credits,external_ids'
    });
  }
}

// Rate-limited detail fetcher for MovieCard (less needed with TMDB but kept for compatibility)
const detailQueue: Array<{
  id: string;
  resolve: (data: any) => void;
  reject: (err: any) => void;
}> = [];
let isProcessingQueue = false;

async function processDetailQueue() {
  if (isProcessingQueue) return;
  isProcessingQueue = true;
  while (detailQueue.length > 0) {
    const batch = detailQueue.splice(0, 5);
    await Promise.allSettled(
      batch.map(async ({ id, resolve, reject }) => {
        try {
          const data = await getMovieDetails(id);
          resolve(data);
        } catch (err) {
          reject(err);
        }
      })
    );
    if (detailQueue.length > 0) {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  isProcessingQueue = false;
}

export function getMovieDetailsQueued(id: string): Promise<any> {
  const cacheKey = id.startsWith('tt') ? `find_${id}` : `detail_${id}`;
  const cached = getCached(cacheKey);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve, reject) => {
    detailQueue.push({ id, resolve, reject });
    processDetailQueue();
  });
}

export function transformDetailToContentItem(
data: any,
existingItem?: ContentItem)
: Partial<ContentItem> {
  if (!data) return {};

  const rating = data.vote_average ?
  Math.round(data.vote_average * 10) / 10 :
  existingItem?.rating;
  const yearStr = data.release_date || data.first_air_date || '';
  const yearNum = parseInt(yearStr.substring(0, 4), 10);
  const isTV =
  data.first_air_date !== undefined || data.number_of_seasons !== undefined;
  const genres = (data.genres || []).map((g: any) => g.name);
  const actors = (data.credits?.cast || []).slice(0, 6).map((a: any) => a.name);
  const directors = (data.credits?.crew || []).
  filter((c: any) => c.job === 'Director').
  map((d: any) => d.name);
  const poster = data.poster_path ?
  posterUrl(data.poster_path) :
  existingItem?.poster;
  const imdbId =
  data.external_ids?.imdb_id || data.imdb_id || existingItem?.imdbId;
  const runtime = data.runtime ? `${data.runtime} min` : existingItem?.runtime;
  const countries = data.production_countries || [];
  const country =
  countries.length > 0 ? countries[0].name : existingItem?.country;

  return {
    title: data.title || data.name || existingItem?.title,
    year: !isNaN(yearNum) ? yearNum : existingItem?.year,
    description: data.overview || existingItem?.description,
    rating: rating || existingItem?.rating,
    genres: genres.length > 0 ? genres : existingItem?.genres,
    poster,
    type: isTV ? 'Series' : 'Movie',
    contentRating: data.adult ? 'R' : existingItem?.contentRating,
    actors: actors.length > 0 ? actors : existingItem?.actors,
    directors: directors.length > 0 ? directors : existingItem?.directors,
    runtime,
    country: country || existingItem?.country,
    imdbId,
    episodes: data.number_of_episodes || existingItem?.episodes
  };
}

export function isMediaAvailable(item: ContentItem): boolean {
  if (!item.title || item.title === 'Unknown' || item.title.trim() === '')
  return false;
  if (!item.poster || item.poster.trim() === '') return false;
  if (!item.year || item.year <= 0 || isNaN(item.year)) return false;
  return true;
}

export function getPhotoUrl(id: string): string {
  return `https://picsum.photos/seed/${id}/600/900`;
}

export function getTrailerUrl(id: string): string {
  return `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(id + ' official trailer')}`;
}

export function getStreamUrl(
imdbId: string,
type: 'Movie' | 'Series',
serverIndex: number = 0,
season: number = 1,
episode: number = 1)
: string {
  const provider = STREAM_PROVIDERS[serverIndex] || STREAM_PROVIDERS[0];
  if (type === 'Series') return provider.tvUrl(imdbId, season, episode);
  return provider.movieUrl(imdbId);
}

// --- Section data fetcher ---
export async function fetchSectionData(
sectionName: string)
: Promise<ContentItem[]> {
  let tmdbResults: ContentItem[] = [];
  
  const config = SECTION_QUERIES[sectionName];
  if (!config) {
    const data = await searchMovies(sectionName.replace(/[^\w\s]/g, '').trim());
    tmdbResults = transformSearchResult(data);
  } else {
    const data = await tmdbFetchRetry(config.endpoint, config.params);
    tmdbResults = transformTmdbResults(data);
  }

  // Add Firebase content
  try {
    const firebaseContent = await getFirebaseContent();
    const combined = [...tmdbResults];
    firebaseContent.forEach((item) => {
      if (!combined.some((t) => t.id === item.id)) {
        combined.push(item);
      }
    });
    return combined;
  } catch (err) {
    console.error('Error adding Firebase content to section:', err);
    return tmdbResults;
  }
}

// --- Genre-based fetcher ---
export async function fetchByGenre(
genre: string,
type?: 'movie' | 'series')
: Promise<ContentItem[]> {
  let tmdbResults: ContentItem[] = [];
  
  const genreId = GENRE_ID_MAP[genre];
  const endpoint = type === 'series' ? '/discover/tv' : '/discover/movie';
  const params: Record<string, string> = {
    sort_by: 'popularity.desc'
  };
  if (genreId) params.with_genres = String(genreId); else
  {
    // Fallback to search if genre not in map
    const data = await searchMovies(genre, 1, type);
    tmdbResults = transformSearchResult(data);
  }

  if (tmdbResults.length === 0) {
    const data = await tmdbFetchRetry(endpoint, params);
    tmdbResults = transformTmdbResults(data);
  }

  // Add Firebase content matching genre
  try {
    const firebaseContent = await getFirebaseContent();
    const genreFiltered = firebaseContent.filter((item) =>
      item.genres?.some((g) => g.toLowerCase() === genre.toLowerCase())
    );
    
    const combined = [...tmdbResults];
    genreFiltered.forEach((item) => {
      if (!combined.some((t) => t.id === item.id)) {
        combined.push(item);
      }
    });
    return combined;
  } catch (err) {
    console.error('Error adding Firebase content to genre:', err);
    return tmdbResults;
  }
}

// --- Related content fetcher ---
export async function fetchRelatedContent(
genres: string[],
excludeId?: string)
: Promise<ContentItem[]> {
  let tmdbResults: ContentItem[] = [];
  
  // Try to get similar movies from TMDB
  if (excludeId && !excludeId.startsWith('tt')) {
    try {
      const data = await tmdbFetchRetry(`/movie/${excludeId}/similar`);
      tmdbResults = transformTmdbResults(data);
      if (tmdbResults.length > 0) {
        // Add Firebase content
        try {
          const firebaseContent = await getFirebaseContent();
          const combined = [...tmdbResults];
          firebaseContent.forEach((item) => {
            if (String(item.id) !== excludeId && !combined.some((t) => t.id === item.id)) {
              combined.push(item);
            }
          });
          return combined;
        } catch {
          return tmdbResults;
        }
      }
    } catch {}
  }

  // Fallback: discover by genre
  const genreIds = genres.map((g) => GENRE_ID_MAP[g]).filter(Boolean);
  if (genreIds.length > 0) {
    const data = await tmdbFetchRetry('/discover/movie', {
      with_genres: genreIds.slice(0, 2).join(','),
      sort_by: 'popularity.desc'
    });
    tmdbResults = transformTmdbResults(data).filter(
      (item) => String(item.id) !== excludeId
    );

    // Add Firebase content
    try {
      const firebaseContent = await getFirebaseContent();
      const genreFiltered = firebaseContent.filter((item) =>
        item.genres?.some((g) => genres.includes(g))
      );
      const combined = [...tmdbResults];
      genreFiltered.forEach((item) => {
        if (String(item.id) !== excludeId && !combined.some((t) => t.id === item.id)) {
          combined.push(item);
        }
      });
      return combined;
    } catch {
      return tmdbResults;
    }
  }

  // Final fallback: trending
  const data = await tmdbFetchRetry('/trending/movie/week');
  tmdbResults = transformTmdbResults(data);
  
  // Add Firebase content
  try {
    const firebaseContent = await getFirebaseContent();
    const combined = [...tmdbResults];
    firebaseContent.forEach((item) => {
      if (!combined.some((t) => t.id === item.id)) {
        combined.push(item);
      }
    });
    return combined;
  } catch {
    return tmdbResults;
  }
}

// --- Trending fetcher for Slider ---
export async function fetchTrending(): Promise<ContentItem[]> {
  const data = await tmdbFetchRetry('/trending/movie/week');
  let tmdbResults = transformTmdbResults(data);
  
  // Add Firebase content to trending
  try {
    const firebaseContent = await getFirebaseContent();
    const combined = [...tmdbResults];
    firebaseContent.forEach((item) => {
      if (!combined.some((t) => t.id === item.id)) {
        combined.push(item);
      }
    });
    return combined;
  } catch {
    return tmdbResults;
  }
}