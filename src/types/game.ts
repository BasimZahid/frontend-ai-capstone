export type Genre = {
  id: number;
  name: string;
  slug: string;
};

export type Platform = {
  platform: {
    id: number;
    name: string;
    slug: string;
  };
};

/** Shape of a single game as returned by RAWG's list endpoints. */
export type Game = {
  id: number;
  slug: string;
  name: string;
  background_image: string | null;
  rating: number;
  rating_top: number;
  released: string | null;
  genres: Genre[];
  platforms: Platform[] | null;
  metacritic: number | null;
};

/** Extended shape returned by RAWG's single-game endpoint. */
export type GameDetail = Game & {
  description_raw: string;
  website: string;
  developers: { id: number; name: string }[];
  publishers: { id: number; name: string }[];
  esrb_rating: { id: number; name: string } | null;
};

export type GamesQueryResult = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
};

/** Minimal snapshot of a game we persist client-side for the Favorites page. */
export type FavoriteGame = {
  id: number;
  slug: string;
  name: string;
  background_image: string | null;
  rating: number;
  genres: string[];
};

export type ApiError = {
  error: string;
};
