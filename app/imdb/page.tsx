"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../components/Catalog.module.css";

interface MediaData {
  id: number;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  backdrop_path: string | null;
  overview: string;
}

export default function ImdbPage() {
  const [imdbId, setImdbId] = useState("");
  const [type, setType] = useState("movie");
  const [result, setResult] = useState<{ media: MediaData; type: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const id = imdbId.trim().replace(/^tt/i, "");
      const response = await fetch(`/api/byimdbid/${type}/tt${encodeURIComponent(id)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Lookup failed.");
      setResult({ media: data, type });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Lookup failed.");
    } finally {
      setLoading(false);
    }
  }

  const title = result?.media.title || result?.media.name || "Untitled";

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.heading}>
          <h1>IMDb lookup</h1>
        </header>
        <div className={styles.lookup}>
          <div className={styles.panel}>
            <form onSubmit={handleSubmit} className={`${styles.form} ${styles.formStack}`}>
              <label>
                Type
                <select value={type} onChange={(event) => setType(event.target.value)}>
                  <option value="movie">Movie</option>
                  <option value="tv">TV show</option>
                </select>
              </label>
              <label>
                IMDb title ID
                <input
                  value={imdbId}
                  onChange={(event) => setImdbId(event.target.value)}
                  placeholder="tt1234567"
                  pattern="[tT]{2}[0-9]+|[0-9]+"
                  required
                />
              </label>
              <button type="submit" disabled={loading} className={styles.primary}>
                {loading ? "Searching…" : "Search"}
              </button>
            </form>
            {error && <p className={`${styles.error} mt-3`} role="alert">{error}</p>}
          </div>
          {result && (
            <article className={styles.panel}>
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="mt-1 mb-3">{result.media.release_date || result.media.first_air_date}</p>
              <Link href={`/imdb/${result.type}/${result.media.id}`} aria-label={`View backdrops for ${title}`}>
                {result.media.backdrop_path && (
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${result.media.backdrop_path}`}
                    alt=""
                    width={500}
                    height={281}
                    className={styles.resultImage}
                  />
                )}
                <span className={`${styles.primary} mt-3`}>View backdrops</span>
              </Link>
              {result.media.overview && <p className={styles.overview}>{result.media.overview}</p>}
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
