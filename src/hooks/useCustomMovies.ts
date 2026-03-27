import { useState, useEffect, useCallback } from 'react';
import { ContentItem } from '../types';

const STORAGE_KEY = 'dp_custom_movies';
const BASE_ID = 50000;

export function useCustomMovies() {
  const [movies, setMovies] = useState<ContentItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setMovies(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse custom movies', e);
      }
    }
  }, []);

  const save = useCallback((items: ContentItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    setMovies(items);
  }, []);

  const addMovie = useCallback((movie: Omit<ContentItem, 'id'>) => {
    setMovies((prev) => {
      const maxId = prev.reduce((max, m) => Math.max(max, m.id), BASE_ID);
      const newMovie: ContentItem = {
        ...movie,
        id: maxId + 1,
        isCustom: true,
        views: 0
      };
      const updated = [...prev, newMovie];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateMovie = useCallback(
    (id: number, updates: Partial<ContentItem>) => {
      setMovies((prev) => {
        const updated = prev.map((m) =>
        m.id === id ? { ...m, ...updates } : m
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    },
    []
  );

  const deleteMovie = useCallback((id: number) => {
    setMovies((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getMovie = useCallback(
    (id: number) => {
      return movies.find((m) => m.id === id) || null;
    },
    [movies]
  );

  return { movies, addMovie, updateMovie, deleteMovie, getMovie };
}