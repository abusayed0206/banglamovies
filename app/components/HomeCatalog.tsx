"use client";

import { useEffect, useState, type ComponentProps } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import MovieCard from "./MovieCard";

type Movie = ComponentProps<typeof MovieCard>["movie"];
type CatalogResult = { results: Movie[]; total_pages: number };
const number = new Intl.NumberFormat("bn-BD");

export default function HomeCatalog() {
  const requestedPage = Number(useSearchParams().get("page"));
  const page = Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= 500 ? requestedPage : 1;
  const [request, setRequest] = useState(0);
  const [result, setResult] = useState<{ page: number; request: number; data?: CatalogResult }>({ page: 0, request: 0 });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`/api/discover/movie?page=${page}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Catalog unavailable");
        const data: CatalogResult = await response.json();
        if (!Array.isArray(data?.results) || !Number.isInteger(data.total_pages)) {
          throw new Error("Invalid catalog response");
        }
        if (!controller.signal.aborted) setResult({ page, request, data });
      } catch {
        if (!controller.signal.aborted) setResult({ page, request });
      }
    }

    void load();
    return () => controller.abort();
  }, [page, request]);

  if (result.page !== page || result.request !== request) {
    return (
      <>
        <p className="sr-only" role="status">সিনেমা লোড হচ্ছে…</p>
        <div className="home-poster-grid" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => <div className="poster-placeholder" key={index} />)}
        </div>
      </>
    );
  }

  if (!result.data) {
    return (
      <div className="catalog-message">
        <p>এই মুহূর্তে সিনেমার তালিকা লোড করা যাচ্ছে না।</p>
        <button type="button" className="site-button" onClick={() => setRequest((attempt) => attempt + 1)}>
          আবার চেষ্টা করুন
        </button>
      </div>
    );
  }

  const last = Math.min(500, result.data.total_pages);
  const start = Math.max(1, Math.min(page - 2, last - 4));
  const pages = Array.from({ length: Math.max(0, Math.min(5, last - start + 1)) }, (_, index) => start + index);
  const pageHref = (value: number) => value === 1 ? "/#catalog" : `/?page=${value}#catalog`;

  return (
    <>
      {result.data.results.length ? (
        <div className="home-poster-grid">
          {result.data.results.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      ) : <p className="catalog-message">এই পাতায় কোনো সিনেমা পাওয়া যায়নি।</p>}
      {(last > 1 || page > 1) && (
        <nav className="catalog-pagination" aria-label="সিনেমার পাতা">
          {page > 1 && <Link href={pageHref(page - 1)} aria-label="আগের পাতা" prefetch={false}><FiChevronLeft aria-hidden /></Link>}
          {pages.map((value) => (
            <Link href={pageHref(value)} key={value} aria-current={page === value ? "page" : undefined} prefetch={false}>
              {number.format(value)}
            </Link>
          ))}
          {page < last && <Link href={pageHref(page + 1)} aria-label="পরের পাতা" prefetch={false}><FiChevronRight aria-hidden /></Link>}
        </nav>
      )}
    </>
  );
}
