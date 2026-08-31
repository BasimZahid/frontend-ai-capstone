import { NextRequest, NextResponse } from "next/server";
import { listGames, RawgError } from "@/lib/rawg";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  try {
    const data = await listGames({
      search: params.get("search") ?? undefined,
      genres: params.get("genre") ?? undefined,
      ordering: params.get("ordering") ?? undefined,
      page: params.get("page") ? Number(params.get("page")) : undefined,
      pageSize: params.get("pageSize")
        ? Number(params.get("pageSize"))
        : undefined,
    });

    return NextResponse.json(data);
  } catch (error) {
    const message =
      error instanceof RawgError ? error.message : "Failed to load games.";
    const status = error instanceof RawgError ? (error.status ?? 502) : 502;

    return NextResponse.json({ error: message }, { status });
  }
}
