import { useState, useEffect, useCallback } from 'react';
import { ContentItem } from '../types';
import {
  searchMovies,
  getMovieDetails,
  transformSearchResult,
  transformDetailToContentItem } from
'../services/api';
import { getAllContentsFromFirebase } from '../services/firebase';
import { allContent } from '../data/content';

export function useApiSearch() {
  const [results, setResults] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const localMatches = allContent.filter(
        (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.genres.some((g) =>
        g.toLowerCase().includes(query.toLowerCase())
        )
      );

      // Fetch Firebase content
      let firebaseMatches: ContentItem[] = [];
      try {
        const firebaseItems = await getAllContentsFromFirebase();
        firebaseMatches = firebaseItems
          .filter((item: any) =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.genres?.some((g: string) =>
              g.toLowerCase().includes(query.toLowerCase())
            )
          )
          .map((item: any) => ({
            ...item,
            id: parseInt(item.id.replace(/[^0-9]/g, '').slice(-8)) || Math.random() * 100000,
            isFirebaseContent: true,
            isCustom: true
          }));
      } catch (fbError) {
        console.error('Firebase search error:', fbError);
      }

      const apiData = await searchMovies(query);
      const apiResults = transformSearchResult(apiData);

      const combined = [...localMatches, ...firebaseMatches];
      apiResults.forEach((apiItem) => {
        if (!combined.some((local) => local.id === apiItem.id)) {
          combined.push(apiItem);
        }
      });

      setResults(combined);
    } catch (err) {
      console.error('Search error:', err);
      setError('Search failed. Showing local results.');

      const localMatches = allContent.filter(
        (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.genres.some((g) =>
        g.toLowerCase().includes(query.toLowerCase())
        )
      );
      setResults(localMatches);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { results, isLoading, error, search, hasSearched };
}

export function useMovieDetail(idOrImdbId?: string | null) {
  const [detail, setDetail] = useState<Partial<ContentItem> | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDetail() {
      if (!idOrImdbId) return;

      setIsLoading(true);
      setError(null);

      try {
        const data = await getMovieDetails(idOrImdbId);
        if (data) {
          const transformed = transformDetailToContentItem(data);
          setDetail(transformed);
        }
      } catch (err) {
        console.error('Detail fetch error:', err);
        setError('Failed to fetch details.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchDetail();
  }, [idOrImdbId]);

  return { detail, isLoading, error };
}