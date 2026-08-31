import { getGameById, RawgError } from "@/lib/rawg";
import type { GameDetail } from "@/types/game";

export type GameDetailModel =
  | { status: "ok"; game: GameDetail }
  | { status: "not-found" }
  | { status: "error"; message: string };

export async function getGameDetailModel(id: string): Promise<GameDetailModel> {
  try {
    const game = await getGameById(id);
    return { status: "ok", game };
  } catch (error) {
    if (error instanceof RawgError && error.status === 404) {
      return { status: "not-found" };
    }

    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Unable to load this game.",
    };
  }
}
