import Link from "next/link";
import GameCard from "@/components/GameCard";
import type { HomeViewModel } from "./homeViewModel";

type HomeViewProps = HomeViewModel;

export default function HomeView({ model }: HomeViewProps) {
  const { hero, popularGames, genres, error } = model;

  return (
    <main className="flex-1 bg-zinc-950 text-zinc-100">
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-violet-500/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/40 via-zinc-950 to-zinc-950"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-300">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="max-w-3xl bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl"
          >
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            {hero.description}
          </p>
          <Link
            href={hero.ctaHref}
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:from-violet-500 hover:to-violet-400 hover:shadow-violet-500/40 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            {hero.ctaLabel}
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200"
          >
            {error}
          </div>
        )}

        <section aria-labelledby="popular-games-heading">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2
                id="popular-games-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Popular Games
              </h2>
              <p className="mt-2 text-zinc-400">
                Trending titles hand-picked for your next session.
              </p>
            </div>
            <Link
              href="/discover"
              className="hidden shrink-0 text-sm font-medium text-violet-300 hover:text-violet-200 sm:block"
            >
              View all &rarr;
            </Link>
          </div>

          {popularGames.length > 0 ? (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {popularGames.map((game) => (
                <li key={game.id}>
                  <GameCard game={game} />
                </li>
              ))}
            </ul>
          ) : (
            !error && (
              <p className="text-zinc-400">No games available right now.</p>
            )
          )}
        </section>

        <section aria-labelledby="genres-heading">
          <div className="mb-8">
            <h2
              id="genres-heading"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Browse by Genre
            </h2>
            <p className="mt-2 text-zinc-400">
              Jump straight into the kinds of games you love most.
            </p>
          </div>

          <ul className="flex flex-wrap gap-3">
            {genres.map((genre) => (
              <li key={genre.id}>
                <Link
                  href={`/discover?genre=${genre.slug}`}
                  className="inline-block rounded-full border border-zinc-700/80 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
                >
                  {genre.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
