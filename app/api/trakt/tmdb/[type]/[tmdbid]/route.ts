import { NextResponse } from "next/server";
import { findTraktId } from "../../../trakt-client";

export async function GET(
  _request: Request,
  { params }: { params: { type: string; tmdbid: string } }
) {
  const { type, tmdbid } = params;
  if (!/^\d+$/.test(tmdbid) || (type !== "movie" && type !== "show")) {
    return NextResponse.json({ error: "Missing or invalid tmdbid/type parameter." }, { status: 400 });
  }

  try {
    const traktId = await findTraktId(tmdbid, type);
    return traktId
      ? NextResponse.json({ traktId })
      : NextResponse.json({ error: "Trakt ID not found for TMDb ID." }, { status: 404 });
  } catch {
    console.error("Trakt ID lookup failed");
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

export const runtime = "edge";
