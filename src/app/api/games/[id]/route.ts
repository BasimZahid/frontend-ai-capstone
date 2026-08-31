import { NextResponse } from "next/server";
import { getGameById, RawgError } from "@/lib/rawg";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const data = await getGameById(id);
    return NextResponse.json(data);
  } catch (error) {
    const message =
      error instanceof RawgError ? error.message : "Failed to load game.";
    const status = error instanceof RawgError ? (error.status ?? 502) : 502;

    return NextResponse.json({ error: message }, { status });
  }
}
