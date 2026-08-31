"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import GameCard from "@/components/GameCard";
import type { Genre } from "@/types/game";
import { useDiscoverGames } from "./useDiscoverGames";

type DiscoverViewProps = {
  genres: Genre[];
  genresError: string | null;
};

const SORT_OPTIONS = [
  { value: "-rating", label: "Top rated" },
  { value: "-released", label: "Newest" },
  { value: "-added", label: "Most popular" },
  { value: "name", label: "Name (A-Z)" },
] as const;

export default function DiscoverView({ genres, genresError }: DiscoverViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const rawSearchParams = useSearchParams();
  const searchParams = useMemo(
    () => rawSearchParams ?? new URLSearchParams(),
    [rawSearchParams],
  );

  const search = searchParams.get("search") ?? "";
  const genre = searchParams.get("genre") ?? "";
  const ordering = searchParams.get("ordering") ?? "-rating";
  const page = Number(searchParams.get("page") ?? "1");

  const [searchInput, setSearchInput] = useState(search);
  // Keep the input in sync when `search` changes from outside this input
  // (e.g. a genre filter reset, browser back/forward). Adjusting state
  // during render (rather than in an effect) avoids an extra render pass.
  const [prevSearch, setPrevSearch] = useState(search);
  if (search !== prevSearch) {
    setPrevSearch(search);
    setSearchInput(search);
  }

  const { games, count, hasNextPage, isLoading, error } = useDiscoverGames({
    search,
    genre,
    ordering,
    page,
  });

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          next.set(key, value);
        } else {
          next.delete(key);
        }
      }

      // Any filter change other than an explicit page change should reset
      // pagination, since the previous page number may no longer exist.
      if (!("page" in updates)) {
        next.delete("page");
      }

      router.push(`${pathname}?${next.toString()}`);
    },
    [pathname, router, searchParams],
  );

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateParams({ search: searchInput.trim() || null });
  };

  const totalPages = Math.max(1, Math.ceil(count / 20));

  return (
    <main className="flex-1 bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Discover Games
          </h1>
          <p className="mt-2 text-zinc-400">
            Search, filter by genre, and sort thousands of titles.
          </p>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="mb-6 flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="discover-search" className="sr-only">
            Search games
          </label>
          <input
            id="discover-search"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search for a game..."
            className="w-full flex-1 rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/25 transition-all hover:from-violet-500 hover:to-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            Search
          </button>
        </form>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateParams({ genre: null })}
              aria-pressed={genre === ""}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                genre === ""
                  ? "border-violet-500 bg-violet-500/20 text-violet-200"
                  : "border-zinc-700/80 bg-zinc-900/80 text-zinc-300 hover:border-violet-500/40"
              }`}
            >
              All genres
            </button>
            {genresError ? (
              <span className="text-sm text-red-300">{genresError}</span>
            ) : (
              genres.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => updateParams({ genre: option.slug })}
                  aria-pressed={genre === option.slug}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                    genre === option.slug
                      ? "border-violet-500 bg-violet-500/20 text-violet-200"
                      : "border-zinc-700/80 bg-zinc-900/80 text-zinc-300 hover:border-violet-500/40"
                  }`}
                >
                  {option.name}
                </button>
              ))
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <label htmlFor="sort-order" className="text-sm text-zinc-400">
              Sort by
            </label>
            <select
              id="sort-order"
              value={ordering}
              onChange={(event) => updateParams({ ordering: event.target.value })}
              className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200"
          >
            {error}
          </div>
        )}

        <div aria-live="polite" aria-busy={isLoading}>
          {isLoading ? (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <li
                  key={index}
                  className="h-64 animate-pulse rounded-xl border border-zinc-800 bg-zinc-900/60"
                />
              ))}
            </ul>
          ) : games.length > 0 ? (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {games.map((game) => (
                <li key={game.id}>
                  <GameCard game={game} />
                </li>
              ))}
            </ul>
          ) : (
            !error && (
              <p className="py-16 text-center text-zinc-400">
                No games matched your search.
              </p>
            )
          )}
        </div>

        {!isLoading && games.length > 0 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => updateParams({ page: String(page - 1) })}
              disabled={page <= 1}
              className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-500/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm text-zinc-400">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => updateParams({ page: String(page + 1) })}
              disabled={!hasNextPage}
              className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-500/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
