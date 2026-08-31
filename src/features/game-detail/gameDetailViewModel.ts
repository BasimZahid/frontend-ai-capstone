import { getGameDetailModel, type GameDetailModel } from "./gameDetailModel";

export type GameDetailViewModel = {
  model: GameDetailModel;
};

export async function getGameDetailViewModel(
  id: string,
): Promise<GameDetailViewModel> {
  return {
    model: await getGameDetailModel(id),
  };
}
