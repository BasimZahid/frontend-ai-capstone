import { beforeEach, describe, expect, it } from "vitest";
import { addFavorite, isFavorited, removeFavorite } from "@/lib/favorites";
import type { FavoriteGame } from "@/types/game";

const game: FavoriteGame = {
  id: 1,
  slug: "test-game",
  name: "Test Game",
  background_image: null,
  rating: 4.2,
  genres: ["Action"],
};

describe("favorites store", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("adds a game to favorites", () => {
    addFavorite(game);
    const stored = JSON.parse(
      window.localStorage.getItem("gamevault:favorites") ?? "[]",
    );
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(game.id);
  });

  it("does not add duplicate favorites", () => {
    addFavorite(game);
    addFavorite(game);
    const stored = JSON.parse(
      window.localStorage.getItem("gamevault:favorites") ?? "[]",
    );
    expect(stored).toHaveLength(1);
  });

  it("removes a game from favorites", () => {
    addFavorite(game);
    removeFavorite(game.id);
    const stored = JSON.parse(
      window.localStorage.getItem("gamevault:favorites") ?? "[]",
    );
    expect(stored).toHaveLength(0);
  });

  it("isFavorited reports correctly", () => {
    expect(isFavorited(game.id, [])).toBe(false);
    expect(isFavorited(game.id, [game])).toBe(true);
  });
});
