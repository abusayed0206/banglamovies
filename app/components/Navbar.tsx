"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiActivity, FiFilm, FiTv } from "react-icons/fi";

const links = [
  { href: "/", label: "সিনেমা", icon: FiFilm },
  { href: "/tv", label: "সিরিজ", icon: FiTv },
  { href: "/trakt", label: "Trakt", icon: FiActivity },
];

export default function Navbar() {
  const path = usePathname();

  return (
    <header className="site-header">
      <div className="site-width site-header-inner">
        <Link href="/" className="site-brand">
          <span className="brand-mark"><FiFilm aria-hidden /></span>
          <span>বাংলা চলচ্চিত্র</span>
        </Link>
        <nav className="site-nav" aria-label="প্রধান মেনু">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? path === "/" || path.startsWith("/movie") : path === href || path.startsWith(href + "/");
            return (
              <Link key={href} href={href} aria-current={active ? (path === href ? "page" : "location") : undefined}>
                <Icon aria-hidden /><span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
