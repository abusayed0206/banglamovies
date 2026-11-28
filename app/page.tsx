import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowDown, FiSearch, FiTv } from "react-icons/fi";
import HomeCatalog from "./components/HomeCatalog";
import TraktStats from "./components/TraktStats";

export default function HomePage() {
  return (
    <div className="site-width home">
      <section className="home-hero" aria-labelledby="home-title">
        <Image src="/bengal-river.webp" alt="" fill unoptimized priority sizes="100vw" className="hero-art" />
        <div className="hero-copy">
          <p className="eyebrow" lang="en">Bengali film & television</p>
          <h1 id="home-title">বাংলা<br />চলচ্চিত্র<span>.</span></h1>
          <p className="hero-description">বাংলা সিনেমা ও সিরিজের সংগ্রহশালা। পছন্দের গল্প খুঁজে নিন।</p>
          <div className="hero-actions">
            <a className="site-button site-button-primary" href="#catalog">সিনেমা খুঁজুন <FiArrowDown aria-hidden /></a>
            <Link className="site-button" href="/tv"><FiTv aria-hidden /> টিভি সিরিজ</Link>
          </div>
        </div>
      </section>

      <section id="catalog" className="home-catalog" aria-labelledby="catalog-title">
        <div className="section-heading">
          <h2 id="catalog-title">সিনেমার সংগ্রহ</h2>
          <form className="catalog-search" action="/search" role="search">
            <label htmlFor="catalog-query" className="sr-only">সিনেমা বা সিরিজ খুঁজুন</label>
            <input id="catalog-query" name="query" type="search" placeholder="সিনেমা বা সিরিজ খুঁজুন" required />
            <button aria-label="খুঁজুন"><FiSearch aria-hidden /></button>
          </form>
        </div>
        <Suspense fallback={<p className="catalog-message" role="status">সিনেমা লোড হচ্ছে…</p>}>
          <HomeCatalog />
        </Suspense>
      </section>
      <TraktStats />
    </div>
  );
}
