"use client";

import Image from "next/image";
import Link from "next/link";
import type { Game } from "@/types/game";
import { isFavorited, useFavorites } from "@/lib/favorites";

type GameCardProps = {
  game: Game;
};

export default function GameCard({ game }: GameCardProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const favorited = isFavorited(game.id, favorites);
  const primaryGenre = game.genres?.[0]?.name;

  const handleToggle = () => {
    toggleFavorite({
      id: game.id,
      slug: game.slug,
      name: game.name,
      background_image: game.background_image,
      rating: game.rating,
      genres: game.genres?.map((genre) => genre.name) ?? [],
    });
  };

  return (
    <article className="group relative overflow-hidden rounded-xl border border-zinc-700/80 bg-zinc-900/80 shadow-lg shadow-black/20 transition-all hover:border-violet-500/40 hover:shadow-violet-500/10">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={favorited}
        aria-label={
          favorited ? `Remove ${game.name} from favorites` : `Add ${game.name} to favorites`
        }
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/70 text-white backdrop-blur-md transition-colors hover:bg-zinc-950/90 focus:outline-none focus:ring-2 focus:ring-violet-400"
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-5 w-5 transition-colors ${
            favorited ? "fill-violet-400 text-violet-400" : "fill-none text-zinc-200"
          }`}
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
      </button>

      <Link href={`/games/${game.id}`} className="block">
        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-violet-900/50 via-zinc-900 to-cyan-900/30">
          {game.background_image ? (
            <Image
              src={game.background_image}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-sm text-zinc-500">No image available</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 font-semibold text-white">{game.name}</h3>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-zinc-400">{primaryGenre ?? "Unknown genre"}</span>
            <span className="font-medium text-cyan-300">
              ★ {game.rating ? game.rating.toFixed(1) : "N/A"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
