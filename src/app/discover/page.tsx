import { Suspense } from "react";
import { listGenres, RawgError } from "@/lib/rawg";
import DiscoverView from "@/features/discover/DiscoverView";
import type { Genre } from "@/types/game";

export const dynamic = "force-dynamic";

async function loadGenres(): Promise<{ genres: Genre[]; error: string | null }> {
  try {
    return { genres: await listGenres(), error: null };
  } catch (error) {
    return {
      genres: [],
      error: error instanceof RawgError ? error.message : "Unable to load genres.",
    };
  }
}

export default async function DiscoverPage() {
  const { genres, error } = await loadGenres();

  return (
    <Suspense
      fallback={
        <main className="flex-1 bg-zinc-950 px-4 py-12 text-zinc-400 sm:px-6 lg:px-8">
          Loading...
        </main>
      }
    >
      <DiscoverView genres={genres} genresError={error} />
    </Suspense>
  );
}
