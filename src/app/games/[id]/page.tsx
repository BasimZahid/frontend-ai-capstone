import { notFound } from "next/navigation";
import { getGameDetailViewModel } from "@/features/game-detail/gameDetailViewModel";
import GameDetailView from "@/features/game-detail/GameDetailView";

export const dynamic = "force-dynamic";

type GamePageProps = {
  params: Promise<{ id: string }>;
};

export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params;
  const { model } = await getGameDetailViewModel(id);

  if (model.status === "not-found") {
    notFound();
  }

  if (model.status === "error") {
    return (
      <main className="flex-1 bg-zinc-950 px-4 py-16 text-zinc-100 sm:px-6 lg:px-8">
        <div
          role="alert"
          className="mx-auto max-w-2xl rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200"
        >
          {model.message}
        </div>
      </main>
    );
  }

  return <GameDetailView game={model.game} />;
}
