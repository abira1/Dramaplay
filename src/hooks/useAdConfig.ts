import { useState, useEffect, useCallback } from 'react';
import { AdPlacement } from '../types';

const STORAGE_KEY = 'dp_ad_config';

export function useAdConfig() {
  const [placements, setPlacements] = useState<AdPlacement[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setPlacements(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse ad config', e);
      }
    }
  }, []);

  const save = useCallback((items: AdPlacement[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    setPlacements(items);
  }, []);

  const addPlacement = useCallback(
    (
    placement: Omit<
      AdPlacement,
      'id' | 'impressions' | 'clicks' | 'createdAt'>) =>

    {
      setPlacements((prev) => {
        const newPlacement: AdPlacement = {
          ...placement,
          id: `ad_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          impressions: 0,
          clicks: 0,
          createdAt: Date.now()
        };
        const updated = [...prev, newPlacement];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    },
    []
  );

  const updatePlacement = useCallback(
    (id: string, updates: Partial<AdPlacement>) => {
      setPlacements((prev) => {
        const updated = prev.map((p) =>
        p.id === id ? { ...p, ...updates } : p
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    },
    []
  );

  const togglePlacement = useCallback((id: string) => {
    setPlacements((prev) => {
      const updated = prev.map((p) =>
      p.id === id ? { ...p, isActive: !p.isActive } : p
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deletePlacement = useCallback((id: string) => {
    setPlacements((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getActivePlacements = useCallback(
    (location: AdPlacement['location']) => {
      return placements.filter((p) => p.location === location && p.isActive);
    },
    [placements]
  );

  return {
    placements,
    addPlacement,
    updatePlacement,
    togglePlacement,
    deletePlacement,
    getActivePlacements
  };
}