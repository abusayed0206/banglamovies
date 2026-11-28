"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchResults } from "../components/SearchResults";
import styles from "../components/Catalog.module.css";

function SearchForm({ query, type }: { query: string; type: string }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(query);
  const [searchType, setSearchType] = useState(type);

  function handleSearch(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/search?query=${encodeURIComponent(trimmed)}&type=${searchType}`);
    }
  }

  return (
    <form onSubmit={handleSearch} role="search" className={styles.form}>
      <input
        type="search"
        aria-label="নাম দিয়ে খুঁজুন"
        placeholder="নাম দিয়ে খুঁজুন"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      <select value={searchType} onChange={(event) => setSearchType(event.target.value)} aria-label="ধরন">
        <option value="movie">চলচ্চিত্র</option>
        <option value="tv">টিভি শো</option>
      </select>
      <button className={styles.primary} type="submit">খুঁজুন</button>
    </form>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query") || "";
  const type = searchParams.get("type") === "tv" ? "tv" : "movie";
  const searchKey = JSON.stringify([query, type]);

  return (
    <div className={styles.content}>
      <header className={styles.heading}>
        <h1>অনুসন্ধান</h1>
        {query && <p>“{query}” এর ফলাফল · {type === "tv" ? "টিভি শো" : "চলচ্চিত্র"}</p>}
      </header>
      <SearchForm key={`form-${searchKey}`} query={query} type={type} />
      {query ? (
        <SearchResults key={`results-${searchKey}`} query={query} type={type} />
      ) : (
        <p className={styles.notice}>চলচ্চিত্র বা টিভি শোর নাম লিখুন।</p>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className={styles.page}>
      <Suspense fallback={<p className={styles.notice} role="status">লোড হচ্ছে…</p>}>
        <SearchContent />
      </Suspense>
    </div>
  );
}
