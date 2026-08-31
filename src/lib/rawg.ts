import type { Game, GameDetail, GamesQueryResult, Genre } from "@/types/game";

// NOTE: this module reads `process.env.RAWG_API_KEY` (no NEXT_PUBLIC_ prefix)
// and must only ever be imported from Server Components or Route Handlers —
// never from a "use client" file — or the key would leak to the browser.

const RAWG_BASE_URL = "https://api.rawg.io/api";

/**
 * Thrown when a RAWG request fails so callers can distinguish "no API key
 * configured" from a generic network/API failure and show the right message.
 */
export class RawgError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "RawgError";
    this.status = status;
  }
}

function getApiKey(): string {
  const key = process.env.RAWG_API_KEY;

  if (!key) {
    throw new RawgError(
      "RAWG_API_KEY is not set. Add it to .env.local (see .env.local.example).",
    );
  }

  return key;
}

async function rawgFetch<T>(
  path: string,
  searchParams: Record<string, string | number | undefined> = {},
): Promise<T> {
  const url = new URL(`${RAWG_BASE_URL}${path}`);
  url.searchParams.set("key", getApiKey());

  for (const [name, value] of Object.entries(searchParams)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(name, String(value));
    }
  }

  let response: Response;

  try {
    response = await fetch(url.toString(), {
      // Game data changes slowly enough that a short cache is fine and
      // keeps us well within RAWG's free-tier rate limits.
      next: { revalidate: 60 * 30 },
    });
  } catch {
    throw new RawgError("Could not reach the RAWG API. Check your connection.");
  }

  if (!response.ok) {
    throw new RawgError(
      `RAWG API request failed (${response.status}).`,
      response.status,
    );
  }

  return (await response.json()) as T;
}

export type ListGamesParams = {
  search?: string;
  genres?: string;
  ordering?: string;
  page?: number;
  pageSize?: number;
};

export function listGames(
  params: ListGamesParams = {},
): Promise<GamesQueryResult> {
  return rawgFetch<GamesQueryResult>("/games", {
    search: params.search,
    genres: params.genres,
    ordering: params.ordering,
    page: params.page,
    page_size: params.pageSize ?? 20,
  });
}

export function getGameById(id: string | number): Promise<GameDetail> {
  return rawgFetch<GameDetail>(`/games/${id}`);
}

export async function listGenres(): Promise<Genre[]> {
  const data = await rawgFetch<{ results: Genre[] }>("/genres", {
    page_size: 40,
  });
  return data.results;
}

/** Convenience helper for the Home page's "Popular Games" rail. */
export async function getPopularGames(limit = 8): Promise<Game[]> {
  const data = await listGames({ ordering: "-rating", pageSize: limit });
  return data.results;
}
