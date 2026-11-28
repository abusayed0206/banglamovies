import PosterCard from "./PosterCard";

interface TvCardProps {
  tv: {
    id: number;
    name: string;
    poster_path: string | null;
    first_air_date: string;
  };
}

export default function TvCard({ tv }: TvCardProps) {
  return (
    <PosterCard
      href={`/tv/${tv.id}`}
      title={tv.name}
      date={tv.first_air_date}
      posterPath={tv.poster_path}
    />
  );
}
