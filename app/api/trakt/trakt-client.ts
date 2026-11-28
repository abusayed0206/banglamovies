const TRAKT_API = "https://api.trakt.tv";

export async function traktRequest(path: string, accessToken?: string) {
  const clientId = process.env.TRAKT_CLIENT_ID;
  if (!clientId) throw new Error("Trakt client ID is unavailable");

  const headers = new Headers({
    "trakt-api-version": "2",
    "trakt-api-key": clientId,
  });
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  const response = await fetch(`${TRAKT_API}${path}`, { headers, cache: "no-store" });
  if (!response.ok) throw new Error(`Trakt upstream status ${response.status}`);
  return response.json();
}

export async function findTraktId(tmdbId: string, type: "movie" | "show") {
  const result: { movie?: { ids: { trakt: number } }; show?: { ids: { trakt: number } } }[] =
    await traktRequest(`/search/tmdb/${tmdbId}?type=${type}`);
  return result[0]?.[type]?.ids.trakt ?? null;
}
