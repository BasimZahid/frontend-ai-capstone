import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import type { GameDetail } from "@/types/game";

type GameDetailViewProps = {
  game: GameDetail;
};

export default function GameDetailView({ game }: GameDetailViewProps) {
  const platforms = game.platforms?.map((entry) => entry.platform.name) ?? [];
  const releaseDate = game.released
    ? new Date(game.released).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Unknown";

  return (
    <main className="flex-1 bg-zinc-950 text-zinc-100">
      <div className="relative h-64 w-full overflow-hidden border-b border-violet-500/20 sm:h-80 lg:h-96">
        {game.background_image ? (
          <Image
            src={game.background_image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-violet-900/50 via-zinc-900 to-cyan-900/30" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"
        />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/discover"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-violet-300 hover:text-violet-200"
        >
          &larr; Back to Discover
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {game.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
              <span className="font-medium text-cyan-300">
                ★ {game.rating ? game.rating.toFixed(1) : "N/A"}
              </span>
              {game.metacritic && <span>Metacritic: {game.metacritic}</span>}
              <span>Released: {releaseDate}</span>
            </div>
          </div>

          <FavoriteButton
            game={{
              id: game.id,
              slug: game.slug,
              name: game.name,
              background_image: game.background_image,
              rating: game.rating,
              genres: game.genres?.map((genre) => genre.name) ?? [],
            }}
          />
        </div>

        {game.genres?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {game.genres.map((genre) => (
              <Link
                key={genre.id}
                href={`/discover?genre=${genre.slug}`}
                className="rounded-full border border-zinc-700/80 bg-zinc-900/80 px-4 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-500/50 hover:text-violet-200"
              >
                {genre.name}
              </Link>
            ))}
          </div>
        )}

        {game.description_raw && (
          <p className="mt-8 max-w-3xl whitespace-pre-line leading-relaxed text-zinc-300">
            {game.description_raw}
          </p>
        )}

        <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-800 pt-8 sm:grid-cols-2">
          {platforms.length > 0 && (
            <div>
              <dt className="text-sm font-semibold text-zinc-400">Platforms</dt>
              <dd className="mt-1 text-zinc-200">{platforms.join(", ")}</dd>
            </div>
          )}

          {game.developers?.length > 0 && (
            <div>
              <dt className="text-sm font-semibold text-zinc-400">Developers</dt>
              <dd className="mt-1 text-zinc-200">
                {game.developers.map((developer) => developer.name).join(", ")}
              </dd>
            </div>
          )}

          {game.publishers?.length > 0 && (
            <div>
              <dt className="text-sm font-semibold text-zinc-400">Publishers</dt>
              <dd className="mt-1 text-zinc-200">
                {game.publishers.map((publisher) => publisher.name).join(", ")}
              </dd>
            </div>
          )}

          {game.esrb_rating && (
            <div>
              <dt className="text-sm font-semibold text-zinc-400">ESRB Rating</dt>
              <dd className="mt-1 text-zinc-200">{game.esrb_rating.name}</dd>
            </div>
          )}

          {game.website && (
            <div>
              <dt className="text-sm font-semibold text-zinc-400">Website</dt>
              <dd className="mt-1">
                <a
                  href={game.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-300 underline hover:text-violet-200"
                >
                  {game.website}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </main>
  );
}
