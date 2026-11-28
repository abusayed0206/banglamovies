export const TRAKT_TRACKER = "https://trakt.sayed.app";
const CACHE_TTL = 30 * 60 * 1000;

function record(value: unknown) {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function count(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : undefined;
}

function timestamp(value: unknown) {
  return typeof value === "string" && Number.isFinite(Date.parse(value))
    ? value
    : undefined;
}

function title(value: unknown) {
  const name = record(value)?.title;
  return typeof name === "string" && name.trim() ? name : undefined;
}

export function parseStats(payload: unknown) {
  const envelope = record(payload);
  const fetchedAt = timestamp(record(envelope?.metadata)?.fetched_at);
  const data = record(envelope?.data);
  const movies = record(data?.movies);
  const shows = record(data?.shows);
  const episodes = record(data?.episodes);
  const movieCount = count(movies?.watched);
  const showCount = count(shows?.watched);
  const episodeCount = count(episodes?.watched);
  const movieMinutes = count(movies?.minutes);
  const episodeMinutes = count(episodes?.minutes);

  if (
    fetchedAt === undefined || movieCount === undefined || showCount === undefined ||
    episodeCount === undefined || movieMinutes === undefined || episodeMinutes === undefined
  ) return undefined;

  return {
    fetchedAt,
    movies: movieCount,
    shows: showCount,
    episodes: episodeCount,
    hours: Math.round((movieMinutes + episodeMinutes) / 60),
  };
}

function parsePlay(value: unknown, type: "movie" | "episode") {
  const play = record(value);
  const id = count(play?.id);
  const watchedAt = timestamp(play?.watched_at);
  const name = title(type === "movie" ? play?.movie : play?.show);
  if (play?.type !== type || id === undefined || !watchedAt || !name) return undefined;

  const episode = record(play.episode);
  const season = count(episode?.season);
  const number = count(episode?.number);
  return {
    id,
    type,
    watchedAt,
    name,
    episodeTitle: title(episode),
    episodeCode: type === "episode" && season !== undefined && number !== undefined
      ? `S${String(season).padStart(2, "0")}E${String(number).padStart(2, "0")}`
      : undefined,
  };
}

export function parseHistory(payload: unknown) {
  const response = record(payload);
  const movies = record(response?.movies)?.data;
  const shows = record(response?.shows)?.data;
  if (!Array.isArray(movies) || !Array.isArray(shows)) return undefined;

  const plays = [
    ...movies.map((play) => parsePlay(play, "movie")),
    ...shows.map((play) => parsePlay(play, "episode")),
  ];
  const valid = plays.filter((play) => play !== undefined);
  if (valid.length !== plays.length) return undefined;
  return valid.sort((left, right) => Date.parse(right.watchedAt) - Date.parse(left.watchedAt));
}

export function createTraktResource<T>(endpoint: string, parse: (payload: unknown) => T | undefined) {
  const key = `sayed-trakt-v1:${endpoint}`;
  let cached: { data: T; savedAt: number } | undefined;
  let pending: Promise<T> | undefined;

  return {
    read() {
      if (!cached) {
        try {
          const saved = record(JSON.parse(window.localStorage.getItem(key) ?? "null"));
          const savedAt = count(saved?.savedAt);
          const data = parse(saved?.payload);
          if (data !== undefined && savedAt !== undefined && savedAt <= Date.now()) {
            cached = { data, savedAt };
          }
        } catch {
          // The memory cache still works when browser storage is blocked.
        }
      }
      return cached?.data;
    },
    refresh() {
      if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
        return Promise.resolve(cached.data);
      }
      if (!pending) {
        pending = (async () => {
          const response = await fetch(`${TRAKT_TRACKER}/api/trakt/user/${endpoint}`, {
            credentials: "omit",
            signal: AbortSignal.timeout(8000),
          });
          if (!response.ok) throw new Error(`Trakt responded with HTTP ${response.status}`);

          const payload: unknown = await response.json();
          const data = parse(payload);
          if (data === undefined) throw new Error("Invalid Trakt response");

          const savedAt = Date.now();
          cached = { data, savedAt };
          try {
            window.localStorage.setItem(key, JSON.stringify({ payload, savedAt }));
          } catch {
            // Rendering can continue from the memory cache.
          }
          return data;
        })().finally(() => {
          pending = undefined;
        });
      }
      return pending;
    },
  };
}
