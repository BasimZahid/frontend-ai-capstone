import { NextResponse } from "next/server";
import { listGenres, RawgError } from "@/lib/rawg";

export async function GET() {
  try {
    const data = await listGenres();
    return NextResponse.json({ results: data });
  } catch (error) {
    const message =
      error instanceof RawgError ? error.message : "Failed to load genres.";
    const status = error instanceof RawgError ? (error.status ?? 502) : 502;

    return NextResponse.json({ error: message }, { status });
  }
}
