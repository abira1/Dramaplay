import { ContentItem } from '../types';

export const ALLOWED_GENRES = [
'Action',
'Romance',
'Thriller',
'Comedy',
'Drama',
'Horror',
'Mystery',
'Crime',
'Adventure',
'Fantasy',
'Sci-Fi',
'Family',
'Emotional',
'Suspense',
'Biography',
'Historical',
'War',
'School/College',
'Revenge',
'Survival'];


export const genreColors: Record<string, string> = {
  Action: 'action',
  Romance: 'romance',
  Thriller: 'thriller',
  Comedy: 'comedy',
  Drama: 'drama',
  Horror: 'horror',
  Mystery: 'mystery',
  Crime: 'crime',
  Adventure: 'adventure',
  Fantasy: 'fantasy',
  'Sci-Fi': 'scifi',
  Family: 'family',
  Emotional: 'emotional',
  Suspense: 'suspense',
  Biography: 'biography',
  Historical: 'historical',
  War: 'war',
  'School/College': 'school',
  Revenge: 'revenge',
  Survival: 'survival'
};

export const homeSectionsList = [
'Trending Now 🔥',
'New Releases 🆕',
'Korean Hits 🇰🇷',
'Romance Stories 💕',
'Action 💥',
'Fantasy ✨',
'Comedy 😂',
'Completed Series'];


export const movieSeriesGenres = [
'Action',
'Thriller',
'Romance',
'Horror',
'War',
'Crime',
'Mystery',
'Comedy',
'Sci-Fi',
'History'];


export const sortOptions = [
'Top Rated',
'Newest',
'Oldest',
'Upcoming',
'Trending'];


export const countries = [
'All Regions',
'Australia',
'Bangladesh',
'Canada',
'China',
'France',
'India',
'Indonesia',
'Japan',
'Malaysia',
'Pakistan',
'Philippines',
'South Korea',
'Spain',
'Taiwan',
'Thailand',
'Turkey',
'UK',
'USA',
'Vietnam'];


export const libraryGenres = [
'All Genres',
'Action',
'Adventure',
'Comedy',
'Crime',
'Documentary',
'Drama',
'Emotional',
'Family',
'Fantasy',
'History',
'Horror',
'Mystery',
'Romance',
'Revenge',
'School/College',
'Sci-Fi',
'Suspense',
'Thriller'];


export const years = [
'All Time Periods',
'2026',
'2025',
'2024',
'2023',
'2022',
'2021',
'2020',
'2019',
'2018',
'2017',
'2016',
'2015',
'2014',
'2013',
'2012',
'2011',
'2010',
'2009',
'2008',
'2007',
'2006',
'2005',
'2004',
'2003',
'2002',
'2001',
'2000'];


export const allContent: ContentItem[] = [
{
  id: 1,
  title: 'Hidden Love',
  year: 2023,
  country: 'China',
  rating: 9.2,
  episodes: 25,
  type: 'Series',
  genres: ['Romance', 'Comedy', 'School/College'],
  audio: 3,
  cc: 4,
  poster: 'https://picsum.photos/seed/hidden/600/900',
  banner: 'https://picsum.photos/seed/hiddenb/1200/400',
  description:
  "A heartwarming story of a girl's secret crush that spans years.",
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  views: 12500,
  imdbId: 'tt21374390'
},
{
  id: 2,
  title: 'The Untamed',
  year: 2019,
  country: 'China',
  rating: 9.5,
  episodes: 50,
  type: 'Series',
  genres: ['Action', 'Fantasy', 'Adventure'],
  audio: 5,
  cc: 7,
  poster: 'https://picsum.photos/seed/untamed/600/900',
  banner: 'https://picsum.photos/seed/untamedb/1200/400',
  description:
  'Two cultivators uncover a conspiracy while solving mysterious cases.',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  views: 10800,
  imdbId: 'tt10Mo9057'
},
{
  id: 3,
  title: 'Crash Landing on You',
  year: 2019,
  country: 'Korea',
  rating: 9.4,
  episodes: 16,
  type: 'Series',
  genres: ['Romance', 'Comedy', 'Drama'],
  audio: 4,
  cc: 5,
  poster: 'https://picsum.photos/seed/cloy/600/900',
  banner: 'https://picsum.photos/seed/cloyb/1200/400',
  description:
  'A South Korean heiress accidentally paraglides into North Korea.',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  views: 15200,
  imdbId: 'tt10850932'
},
{
  id: 4,
  title: 'Train to Busan',
  year: 2016,
  country: 'Korea',
  rating: 8.8,
  type: 'Movie',
  genres: ['Horror', 'Thriller', 'Survival'],
  audio: 6,
  cc: 8,
  poster: 'https://picsum.photos/seed/busan/600/900',
  banner: 'https://picsum.photos/seed/busanb/1200/400',
  description: 'A zombie outbreak on a train to Busan.',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  views: 9800,
  imdbId: 'tt5700672'
},
{
  id: 5,
  title: 'Squid Game',
  year: 2021,
  country: 'Korea',
  rating: 8.7,
  episodes: 9,
  type: 'Series',
  genres: ['Thriller', 'Drama', 'Survival'],
  audio: 3,
  cc: 4,
  poster: 'https://picsum.photos/seed/squid/600/900',
  banner: 'https://picsum.photos/seed/squidb/1200/400',
  description:
  'Hundreds of cash-strapped players accept a deadly invitation.',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  views: 20500,
  imdbId: 'tt10919420'
}];


// sliderItems removed — Slider now fetches real trending data from OMDb API

export const solidColors = [
'#f39c12',
'#e74c3c',
'#2ecc71',
'#3498db',
'#9b59b6',
'#1abc9c',
'#e67e22',
'#00cec9',
'#fdcb6e',
'#6c5ce7'];

export const gradientColors = [
'linear-gradient(135deg, #f093fb, #f5576c)',
'linear-gradient(135deg, #5ee7df, #b490ca)',
'linear-gradient(135deg, #f6d365, #fda085)',
'linear-gradient(135deg, #84fab0, #8fd3f4)',
'linear-gradient(135deg, #a1c4fd, #c2e9fb)'];