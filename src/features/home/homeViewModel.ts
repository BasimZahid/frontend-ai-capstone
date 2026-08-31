import { getHomeModel, type HomeModel } from "./homeModel";

export type HomeViewModel = {
  model: HomeModel;
};

export async function getHomeViewModel(): Promise<HomeViewModel> {
  return {
    model: await getHomeModel(),
  };
}
