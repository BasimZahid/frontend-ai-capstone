"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { FavoriteGame } from "@/types/game";

const STORAGE_KEY = "gamevault:favorites";
// Fired whenever this tab changes favorites so every mounted useFavorites()
// instance (e.g. a GameCard's heart button and the Favorites page) re-reads.
const FAVORITES_EVENT = "gamevault:favorites-changed";

// Module-level cache: useSyncExternalStore requires getSnapshot to return a
// stable reference when nothing has changed, so we keep the current value
// here and only replace it (never mutate in place) when data actually changes.
let cache: FavoriteGame[] = [];
let initialized = false;

function readFromStorage(): FavoriteGame[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FavoriteGame[]) : [];
  } catch {
    return [];
  }
}

function ensureInitialized() {
  if (!initialized && typeof window !== "undefined") {
    cache = readFromStorage();
    initialized = true;
  }
}

function persist() {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  window.dispatchEvent(new Event(FAVORITES_EVENT));
}

function getSnapshot(): FavoriteGame[] {
  ensureInitialized();
  return cache;
}

function getServerSnapshot(): FavoriteGame[] {
  return [];
}

function subscribe(callback: () => void) {
  ensureInitialized();

  const handleStorage = (event: StorageEvent) => {
    // A change made from another tab — re-sync our cache from localStorage
    // before notifying React (same-tab writes already keep cache current).
    if (event.key === STORAGE_KEY || event.key === null) {
      cache = readFromStorage();
    }
    callback();
  };

  window.addEventListener(FAVORITES_EVENT, callback);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(FAVORITES_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

export function addFavorite(game: FavoriteGame) {
  ensureInitialized();
  if (cache.some((favorite) => favorite.id === game.id)) {
    return;
  }
  cache = [...cache, game];
  persist();
}

export function removeFavorite(id: number) {
  ensureInitialized();
  cache = cache.filter((favorite) => favorite.id !== id);
  persist();
}

export function isFavorited(id: number, favorites: FavoriteGame[]): boolean {
  return favorites.some((favorite) => favorite.id === id);
}

/**
 * Reactive access to the favorites list, backed by localStorage.
 * Re-renders whenever favorites change, whether the change came from this
 * component, another component in the same tab, or another tab entirely.
 */
export function useFavorites() {
  const favorites = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const toggleFavorite = useCallback((game: FavoriteGame) => {
    ensureInitialized();
    if (cache.some((favorite) => favorite.id === game.id)) {
      removeFavorite(game.id);
    } else {
      addFavorite(game);
    }
  }, []);

  return { favorites, toggleFavorite };
}
