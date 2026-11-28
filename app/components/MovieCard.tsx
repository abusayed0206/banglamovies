import PosterCard from "./PosterCard";

interface MovieCardProps {
  movie: {
    id: number;
    title: string;
    poster_path: string | null;
    release_date: string;
  };
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <PosterCard
      href={`/movie/${movie.id}`}
      title={movie.title}
      date={movie.release_date}
      posterPath={movie.poster_path}
    />
  );
}
