import { useState, useEffect } from 'react';
import { ContentItem } from '../types';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<ContentItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('watchlist');
    if (stored) {
      try {
        setWatchlist(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse watchlist', e);
      }
    }
  }, []);

  const toggleWatchlist = (item: ContentItem) => {
    setWatchlist((prev) => {
      const exists = prev.some((w) => w.id === item.id);
      const newWatchlist = exists ?
      prev.filter((w) => w.id !== item.id) :
      [...prev, item];

      localStorage.setItem('watchlist', JSON.stringify(newWatchlist));
      return newWatchlist;
    });
  };

  const isInWatchlist = (id: number) => watchlist.some((w) => w.id === id);

  const clearWatchlist = () => {
    setWatchlist([]);
    localStorage.removeItem('watchlist');
  };

  return { watchlist, toggleWatchlist, isInWatchlist, clearWatchlist };
}