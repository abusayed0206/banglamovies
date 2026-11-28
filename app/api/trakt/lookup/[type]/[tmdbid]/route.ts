import { NextResponse } from "next/server";
import { findTraktId, traktRequest } from "../../../trakt-client";

export async function GET(
  _request: Request,
  { params }: { params: { type: string; tmdbid: string } }
) {
  const { type, tmdbid } = params;
  if (!/^\d+$/.test(tmdbid) || (type !== "movie" && type !== "show")) {
    return NextResponse.json({ error: "Missing or invalid tmdbid/type parameter." }, { status: 400 });
  }

  try {
    const accessToken = process.env.TRAKT_ACCESS_TOKEN;
    if (!accessToken) throw new Error("Trakt access token is unavailable");

    const traktId = await findTraktId(tmdbid, type);
    if (!traktId) {
      return NextResponse.json({ error: "Trakt ID not found for TMDb ID." }, { status: 404 });
    }

    const history = await traktRequest(`/sync/history/${type === "movie" ? "movies" : "shows"}/${traktId}`, accessToken);
    if (!Array.isArray(history)) throw new Error("Invalid Trakt history response");
    if (history.length) return NextResponse.json(history);

    return NextResponse.json([{
      id: null,
      watched_at: "none",
      action: "watch",
      type,
      [type]: {
        title: "Not Watched",
        year: null,
        ids: { trakt: traktId, slug: "", imdb: "", tmdb: Number(tmdbid) },
      },
    }]);
  } catch {
    console.error("Trakt watch history lookup failed");
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

export const runtime = "edge";
