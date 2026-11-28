"use client";

import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import TvCard from "./TvCard";
import styles from "./Catalog.module.css";

interface Media {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  release_date?: string;
  first_air_date?: string;
}

type SearchState =
  | { status: "loading" | "error" }
  | { status: "ready"; results: Media[] };

export function SearchResults({ query, type }: { query: string; type: string }) {
  const [state, setState] = useState<SearchState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setState({ status: "loading" });
      try {
        const params = new URLSearchParams({ query, type });
        const response = await fetch(`/api/search?${params}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Search request failed");

        const data = await response.json();
        if (!Array.isArray(data.results)) throw new Error("Invalid search response");
        if (!controller.signal.aborted) setState({ status: "ready", results: data.results });
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }

    void load();
    return () => controller.abort();
  }, [query, type]);

  if (state.status === "loading") return <p className={styles.notice} role="status">খোঁজা হচ্ছে…</p>;
  if (state.status !== "ready") {
    return <p className={`${styles.notice} ${styles.error}`} role="alert">অনুসন্ধানে সমস্যা হয়েছে।</p>;
  }
  if (!state.results.length) {
    return <p className={styles.notice}>“{query}” নামে কোনো ফল পাওয়া যায়নি।</p>;
  }

  return (
    <div className={styles.grid}>
      {state.results.map((media) =>
        type === "tv" ? (
          <TvCard key={media.id} tv={{ ...media, name: media.name || "Untitled", first_air_date: media.first_air_date || "" }} />
        ) : (
          <MovieCard key={media.id} movie={{ ...media, title: media.title || "Untitled", release_date: media.release_date || "" }} />
        )
      )}
    </div>
  );
}
