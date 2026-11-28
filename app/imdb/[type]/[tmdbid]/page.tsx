"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MdContentCopy } from "react-icons/md";
import styles from "../../../components/Catalog.module.css";

interface Backdrop {
  file_path: string;
}

export default function ImagePage({ params }: { params: { type: string; tmdbid: string } }) {
  const { type, tmdbid } = params;
  const [images, setImages] = useState<Backdrop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchImages() {
      setLoading(true);
      setError(null);
      setMessage("");

      try {
        const response = await fetch(`/api/images/${type}/${tmdbid}`, { signal: controller.signal });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Error fetching images.");
        if (!controller.signal.aborted) setImages(result);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : "Error fetching images.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void fetchImages();
    return () => controller.abort();
  }, [type, tmdbid]);

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => setMessage(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  async function copyImage(filePath: string) {
    try {
      await navigator.clipboard.writeText(`https://image.tmdb.org/t/p/original${filePath}`);
      setMessage("Image URL copied.");
    } catch {
      setMessage("Failed to copy image URL.");
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.heading}>
          <h1>Backdrops</h1>
          <p>TMDb {tmdbid} · Select an image to copy its original URL.</p>
        </header>
        {loading ? (
          <p className={styles.notice} role="status">Loading images…</p>
        ) : error ? (
          <p className={`${styles.notice} ${styles.error}`} role="alert">{error}</p>
        ) : images.length === 0 ? (
          <p className={styles.notice}>No backdrops found.</p>
        ) : (
          <div className={styles.backdrops}>
            {images.map((image, index) => (
              <button
                key={image.file_path}
                type="button"
                className={styles.backdrop}
                aria-label={`Copy URL for backdrop ${index + 1}`}
                onClick={() => void copyImage(image.file_path)}
              >
                <Image
                  src={`https://image.tmdb.org/t/p/w500${image.file_path}`}
                  alt=""
                  width={500}
                  height={281}
                  sizes="(max-width: 480px) 90vw, (max-width: 800px) 45vw, 270px"
                  className={styles.resultImage}
                />
                <span className={styles.iconButton}><MdContentCopy size={18} aria-hidden="true" /></span>
              </button>
            ))}
          </div>
        )}
        {message && <p className={styles.status} role="status">{message}</p>}
      </div>
    </div>
  );
}

export const runtime = "edge";
