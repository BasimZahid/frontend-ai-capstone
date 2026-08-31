"use client";

import type { FavoriteGame } from "@/types/game";
import { isFavorited, useFavorites } from "@/lib/favorites";

type FavoriteButtonProps = {
  game: FavoriteGame;
};

export default function FavoriteButton({ game }: FavoriteButtonProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const favorited = isFavorited(game.id, favorites);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(game)}
      aria-pressed={favorited}
      className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950 ${
        favorited
          ? "bg-violet-500/20 text-violet-200 hover:bg-violet-500/30"
          : "bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${favorited ? "fill-violet-300" : "fill-none"}`}
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20.5s-7.5-4.6-9.7-9C.7 8.1 2 4.9 5 4c2-.6 4 .1 5 2 1-1.9 3-2.6 5-2 3 .9 4.3 4.1 2.7 7.5-2.2 4.4-9.7 9-9.7 9Z"
        />
      </svg>
      {favorited ? "Remove from Favorites" : "Add to Favorites"}
    </button>
  );
}
