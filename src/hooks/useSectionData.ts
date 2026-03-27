import { useState, useEffect, useCallback } from 'react';
import { ContentItem } from '../types';
import {
  fetchSectionData,
  fetchByGenre,
  fetchRelatedContent,
  isMediaAvailable } from
'../services/api';

// Global results cache shared across all hook instances
const sectionCache = new Map<string, ContentItem[]>();
const pendingRequests = new Map<string, Promise<ContentItem[]>>();

async function fetchWithDedup(
key: string,
fetcher: () => Promise<ContentItem[]>)
: Promise<ContentItem[]> {
  if (sectionCache.has(key)) {
    return sectionCache.get(key)!;
  }
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key)!;
  }
  const promise = fetcher().
  then((results) => {
    sectionCache.set(key, results);
    pendingRequests.delete(key);
    return results;
  }).
  catch((err) => {
    pendingRequests.delete(key);
    throw err;
  });
  pendingRequests.set(key, promise);
  return promise;
}

// Hook for fetching a home page section — with retry support
export function useSectionData(sectionName: string) {
  const [items, setItems] = useState<ContentItem[]>(() => {
    return sectionCache.get(`section_${sectionName}`) || [];
  });
  const [isLoading, setIsLoading] = useState(
    !sectionCache.has(`section_${sectionName}`)
  );
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => {
    // Clear cache for this section so it re-fetches
    sectionCache.delete(`section_${sectionName}`);
    pendingRequests.delete(`section_${sectionName}`);
    setError(null);
    setRetryCount((c) => c + 1);
  }, [sectionName]);

  useEffect(() => {
    let cancelled = false;
    const key = `section_${sectionName}`;

    if (sectionCache.has(key)) {
      setItems(sectionCache.get(key)!);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Auto-retry once after 2 seconds on failure
    const attemptFetch = (attempt: number) => {
      fetchWithDedup(key, () => fetchSectionData(sectionName)).
      then((results) => {
        if (!cancelled) {
          setItems(results.filter(isMediaAvailable));
          setIsLoading(false);
          setError(null);
        }
      }).
      catch((err) => {
        if (!cancelled) {
          if (attempt < 1) {
            // Auto-retry once after delay
            sectionCache.delete(key);
            pendingRequests.delete(key);
            setTimeout(() => {
              if (!cancelled) attemptFetch(attempt + 1);
            }, 2000);
          } else {
            console.error(`Section fetch error (${sectionName}):`, err);
            setError('Failed to load');
            setIsLoading(false);
          }
        }
      });
    };

    attemptFetch(0);

    return () => {
      cancelled = true;
    };
  }, [sectionName, retryCount]);

  return { items, isLoading, error, retry };
}

// Hook for fetching genre-based content
export function useGenreData(genre: string, type?: 'movie' | 'series') {
  const cacheKey = `genre_${genre}_${type || 'all'}`;
  const [items, setItems] = useState<ContentItem[]>(() => {
    return sectionCache.get(cacheKey) || [];
  });
  const [isLoading, setIsLoading] = useState(!sectionCache.has(cacheKey));
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => {
    sectionCache.delete(cacheKey);
    pendingRequests.delete(cacheKey);
    setError(null);
    setRetryCount((c) => c + 1);
  }, [cacheKey]);

  useEffect(() => {
    let cancelled = false;

    if (sectionCache.has(cacheKey)) {
      setItems(sectionCache.get(cacheKey)!);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    fetchWithDedup(cacheKey, () => fetchByGenre(genre, type)).
    then((results) => {
      if (!cancelled) {
        setItems(results.filter(isMediaAvailable));
        setIsLoading(false);
      }
    }).
    catch((err) => {
      if (!cancelled) {
        console.error(`Genre fetch error (${genre}):`, err);
        setError('Failed to load');
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [genre, type, cacheKey, retryCount]);

  return { items, isLoading, error, retry };
}

// Hook for fetching related content in PlayerPage
export function useRelatedContent(genres: string[], excludeImdbId?: string) {
  const cacheKey = `related_${genres.slice(0, 2).join('_')}_${excludeImdbId || ''}`;
  const [items, setItems] = useState<ContentItem[]>(() => {
    return sectionCache.get(cacheKey) || [];
  });
  const [isLoading, setIsLoading] = useState(!sectionCache.has(cacheKey));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (genres.length === 0 && !excludeImdbId) {
      setIsLoading(false);
      return;
    }

    if (sectionCache.has(cacheKey)) {
      setItems(sectionCache.get(cacheKey)!);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    fetchWithDedup(cacheKey, () => fetchRelatedContent(genres, excludeImdbId)).
    then((results) => {
      if (!cancelled) {
        setItems(results.filter(isMediaAvailable).slice(0, 6));
        setIsLoading(false);
      }
    }).
    catch((err) => {
      if (!cancelled) {
        console.error('Related content fetch error:', err);
        setError('Failed to load');
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [cacheKey, genres.length, excludeImdbId]);

  return { items, isLoading, error };
}