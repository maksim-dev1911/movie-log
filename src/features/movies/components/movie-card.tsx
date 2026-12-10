import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

interface MovieCardProps {
  movie: {
    id: number;
    title: string;
    year: number;
  };
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      prefetch={false}
      className="block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Card className="h-full gap-0 rounded-lg border py-0 ring-0 transition-colors hover:border-zinc-600">
        <div
          aria-hidden="true"
          className="flex aspect-[2/3] items-center justify-center bg-muted font-mono text-xs text-muted-foreground"
        >
          Poster 2:3
        </div>
        <CardContent className="p-3">
          <h2 className="text-sm leading-5 font-semibold">{movie.title}</h2>
          <p className="text-sm text-muted-foreground">{movie.year}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
