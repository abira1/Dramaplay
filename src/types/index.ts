export interface ContentItem {
  id: number;
  title: string;
  year: number;
  country: string;
  rating: number;
  episodes?: number;
  type: 'Movie' | 'Series';
  genres: string[];
  audio?: number;
  cc?: number;
  poster: string;
  banner: string;
  description: string;
  videoUrl: string;
  views: number;
  imdbId?: string;
  tmdbId?: number;
  runtime?: string;
  contentRating?: string;
  actors?: string[];
  directors?: string[];
  isCustom?: boolean;
  embedUrl?: string;
  serverUrls?: string[];
  episodeUrls?: string[];
}

export type PageType =
'home' |
'movies' |
'series' |
'tvshows' |
'library' |
'search' |
'watchlist' |
'player' |
'privacy' |
'disclaimer' |
'about' |
'admin';

export interface FilterState {
  sort: string;
  country: string;
  genre: string;
  year: string;
}

export interface AdPlacement {
  id: string;
  name: string;
  provider: 'adsterra' | 'custom' | 'starlink';
  scriptCode: string;
  location:
  'homepage-top' |
  'homepage-between' |
  'player-pre' |
  'player-sidebar' |
  'footer' |
  'sidebar';
  isActive: boolean;
  impressions: number;
  clicks: number;
  createdAt: number;
}