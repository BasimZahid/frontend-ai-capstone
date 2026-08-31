import HomeView from "@/features/home/HomeView";
import { getHomeViewModel } from "@/features/home/homeViewModel";

// Popular games change often enough (and RAWG's key is per-request) that
// this page is rendered dynamically rather than statically at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  const viewModel = await getHomeViewModel();

  return <HomeView model={viewModel.model} />;
}
