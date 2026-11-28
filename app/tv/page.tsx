"use client";

import React, { useEffect, useState, Suspense } from "react";
import TvCard from "@/app/components/TvCard";
import styles from "@/app/components/Catalog.module.css";
import { useSearchParams, useRouter } from "next/navigation";

interface TV {
  id: number;
  name: string;
  poster_path: string;
  first_air_date: string; // Use first_air_date for TV shows
}

const convertToBengaliDigits = (num: number): string => {
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return num
    .toString() // Convert the number to a string
    .split("") // Split it into individual characters
    .map((digit) => bengaliDigits[parseInt(digit)] || digit) // Map each digit to its Bengali counterpart, or keep non-digit characters
    .join(""); // Join the mapped digits back together
};

const fetchTVShows = async (page: number) => {
  const response = await fetch(`/api/discover/tv?page=${page}`);
  if (!response.ok) {
    throw new Error("Failed to fetch TV shows");
  }
  return response.json();
};

const TvShowList = () => {
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const [searchQuery, setSearchQuery] = useState("");
  const [tvShows, setTvShows] = useState<TV[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?query=${encodeURIComponent(searchQuery)}&type=tv`);
    }
  };

  useEffect(() => {
    const loadTVShows = async () => {
      setLoading(true);
      try {
        const data = await fetchTVShows(currentPage);
        setTvShows(data.results);
        setTotalPages(data.total_pages);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("টিভি শো লোড করার সময় একটি ত্রুটি ঘটেছে।");
      } finally {
        setLoading(false);
      }
    };

    loadTVShows();
  }, [currentPage]);

  const handlePagination = (newPage: number) => {
    window.location.href = `/tv?page=${newPage}`;
  };

  const getPaginationNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className={styles.content}>
      <header className={styles.heading}>
        <h1>টিভি শো</h1>
      </header>
      <form onSubmit={handleSearch} role="search" className={styles.form}>
        <input
          type="search"
          aria-label="নাম দিয়ে খুঁজুন"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="নাম দিয়ে খুঁজুন"
        />
        <button type="submit" className={styles.primary}>খুঁজুন</button>
      </form>
      {loading ? (
        <p className={styles.notice} role="status">লোড হচ্ছে…</p>
      ) : error ? (
        <p className={`${styles.notice} ${styles.error}`} role="alert">{error}</p>
      ) : (
        <>
          <div className={styles.grid}>
            {tvShows.map((item) => <TvCard key={item.id} tv={item} />)}
          </div>
          <nav className={styles.pagination} aria-label="পাতা নির্বাচন">
            {getPaginationNumbers().map((page) => (
              <button
                key={page}
                onClick={() => handlePagination(page)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {convertToBengaliDigits(page)}
              </button>
            ))}
            {currentPage < totalPages && (
              <button onClick={() => handlePagination(currentPage + 1)}>
                পরের পাতা
              </button>
            )}
          </nav>
        </>
      )}
    </div>
  );
};

export default function CatalogPage() {
  return (
    <div className={styles.page}>
      <Suspense fallback={<p className={styles.notice} role="status">লোড হচ্ছে…</p>}>
        <TvShowList />
      </Suspense>
    </div>
  );
}
