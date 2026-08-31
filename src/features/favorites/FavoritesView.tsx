"use client";

import Image from "next/image";
import Link from "next/link";
import { removeFavorite, useFavorites } from "@/lib/favorites";

export default function FavoritesView() {
  const { favorites } = useFavorites();

  return (
    <main className="flex-1 bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Favorites
          </h1>
          <p className="mt-2 text-zinc-400">
            Games you&apos;ve saved for later, stored right in this browser.
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-6 py-16 text-center">
            <p className="text-zinc-400">
              You haven&apos;t added any favorites yet.
            </p>
            <Link
              href="/discover"
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:from-violet-500 hover:to-violet-400"
            >
              Discover games
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {favorites.map((game) => (
              <li key={game.id}>
                <article className="group relative overflow-hidden rounded-xl border border-zinc-700/80 bg-zinc-900/80 shadow-lg shadow-black/20 transition-all hover:border-violet-500/40">
                  <button
                    type="button"
                    onClick={() => removeFavorite(game.id)}
                    aria-label={`Remove ${game.name} from favorites`}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950/70 text-white backdrop-blur-md transition-colors hover:bg-zinc-950/90 focus:outline-none focus:ring-2 focus:ring-violet-400"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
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
                          <span className="text-sm text-zinc-500">
                            No image available
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="line-clamp-1 font-semibold text-white">
                        {game.name}
                      </h3>
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <span className="text-zinc-400">
                          {game.genres[0] ?? "Unknown genre"}
                        </span>
                        <span className="font-medium text-cyan-300">
                          ★ {game.rating ? game.rating.toFixed(1) : "N/A"}
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
