import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Movie } from "@/features/movies/movies.service";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      prefetch={false}
      className="block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Card className="h-full gap-0 rounded-lg border py-0 ring-0 transition-colors hover:border-zinc-600">
        <div className="aspect-[2/3] bg-muted">
          {movie.posterUrl ? (
            <Image
              src={movie.posterUrl}
              alt=""
              width={500}
              height={750}
              sizes="(min-width: 1280px) 220px, (min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              style={{
                width: "100%",
                height: "auto",
                aspectRatio: "2 / 3",
                objectFit: "cover",
              }}
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
              No poster available
            </div>
          )}
        </div>
        <CardContent className="p-3">
          <h2 className="text-sm leading-5 font-semibold">{movie.title}</h2>
          <p className="text-sm text-muted-foreground">
            {movie.releaseDate ? movie.releaseDate.slice(0, 4) : "—"}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
