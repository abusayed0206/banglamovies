import Image from "next/image";
import { FiArrowUpRight, FiFilm } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width site-footer-inner">
        <div className="footer-attribution">
          <div className="site-brand"><span className="brand-mark"><FiFilm aria-hidden /></span> বাংলা চলচ্চিত্র</div>
          <p>চলচ্চিত্র ও সিরিজের তথ্য TMDB থেকে নেওয়া হয়েছে। এই সাইটটি TMDB দ্বারা অনুমোদিত বা প্রত্যয়িত নয়।</p>
        </div>
        <div className="footer-links">
          <a href="https://www.themoviedb.org/u/abusayed0206" aria-label="TMDB প্রোফাইল">
            <Image src="/tmdb.svg" alt="TMDB" width={62} height={25} />
          </a>
          <a href="https://letterboxd.com/abusayed">Letterboxd <FiArrowUpRight aria-hidden /></a>
          <a href="https://trakt.tv/users/lrs">Trakt <FiArrowUpRight aria-hidden /></a>
          <a href="https://github.com/abusayed0206/banglamovies/">GitHub <FiArrowUpRight aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
