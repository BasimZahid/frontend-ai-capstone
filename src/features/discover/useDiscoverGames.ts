"use client";

import { useEffect, useState } from "react";
import type { Game, GamesQueryResult } from "@/types/game";

export type DiscoverFilters = {
  search: string;
  genre: string;
  ordering: string;
  page: number;
};

export type DiscoverState = {
  games: Game[];
  count: number;
  hasNextPage: boolean;
  isLoading: boolean;
  error: string | null;
};

const PAGE_SIZE = 20;

export function useDiscoverGames(filters: DiscoverFilters): DiscoverState {
  const [state, setState] = useState<DiscoverState>({
    games: [],
    count: 0,
    hasNextPage: false,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function run() {
      setState((current) => ({ ...current, isLoading: true, error: null }));

      const params = new URLSearchParams({
        page: String(filters.page),
        pageSize: String(PAGE_SIZE),
      });
      if (filters.search) params.set("search", filters.search);
      if (filters.genre) params.set("genre", filters.genre);
      if (filters.ordering) params.set("ordering", filters.ordering);

      try {
        const response = await fetch(`/api/games?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = await response.json();

        if (cancelled) return;

        if (!response.ok) {
          setState({
            games: [],
            count: 0,
            hasNextPage: false,
            isLoading: false,
            error: data.error ?? "Failed to load games.",
          });
          return;
        }

        const result = data as GamesQueryResult;
        setState({
          games: result.results,
          count: result.count,
          hasNextPage: Boolean(result.next),
          isLoading: false,
          error: null,
        });
      } catch (error) {
        if (cancelled || (error as Error).name === "AbortError") return;
        setState({
          games: [],
          count: 0,
          hasNextPage: false,
          isLoading: false,
          error: "Failed to load games.",
        });
      }
    }

    run();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [filters.search, filters.genre, filters.ordering, filters.page]);

  return state;
}
