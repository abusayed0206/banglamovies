import Image from "next/image";
import Link from "next/link";
import styles from "./Catalog.module.css";

interface PosterCardProps {
  href: string;
  title: string;
  date: string;
  posterPath: string | null;
}

export default function PosterCard({ href, title, date, posterPath }: PosterCardProps) {
  const year = new Date(date).getFullYear();
  const formattedYear = Number.isFinite(year)
    ? new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(year)
    : null;

  return (
    <Link href={href} className={styles.card}>
      <Image
        src={posterPath ? `https://image.tmdb.org/t/p/w500${posterPath}` : "/sayed.jpg"}
        alt=""
        width={500}
        height={750}
        sizes="(max-width: 607px) 45vw, (max-width: 1119px) 25vw, 190px"
      />
      <div className={styles.cardText}>
        <h2>{title}</h2>
        {formattedYear && <p>{formattedYear}</p>}
      </div>
    </Link>
  );
}
