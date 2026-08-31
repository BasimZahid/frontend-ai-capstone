import { getPopularGames, listGenres } from "@/lib/rawg";
import type { Game, Genre } from "@/types/game";

export type HomeModel = {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  popularGames: Game[];
  genres: Genre[];
  error: string | null;
};

const hero = {
  eyebrow: "Welcome to GameVault",
  heading: "Discover Your Next Game",
  description:
    "Explore thousands of titles, track your favorites, and find your next adventure in one sleek gaming hub.",
  ctaLabel: "Explore Games",
  ctaHref: "/discover",
};

export async function getHomeModel(): Promise<HomeModel> {
  try {
    const [popularGames, genres] = await Promise.all([
      getPopularGames(8),
      listGenres(),
    ]);

    return { hero, popularGames, genres, error: null };
  } catch (error) {
    return {
      hero,
      popularGames: [],
      genres: [],
      error:
        error instanceof Error
          ? error.message
          : "Unable to load games right now.",
    };
  }
}
