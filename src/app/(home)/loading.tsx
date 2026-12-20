import { Card, CardContent } from "@/components/ui/card";
import { PopularMoviesGrid } from "@/features/movies/components/popular-movies-grid";
import { cn } from "@/lib/utils";

export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Loading popular movies...</span>
      <PopularMoviesGrid>
        {Array.from({ length: 10 }, (_, index) => (
          <Card
            key={index}
            aria-hidden="true"
            className={cn(
              "gap-0 rounded-lg border py-0 ring-0",
              index >= 6 && "hidden sm:flex",
            )}
          >
            <div className="aspect-[2/3] bg-muted motion-safe:animate-pulse" />
            <CardContent className="space-y-2 p-3">
              <div className="h-3.5 w-3/4 rounded-md bg-muted motion-safe:animate-pulse" />
              <div className="h-3 w-1/3 rounded-md bg-muted motion-safe:animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </PopularMoviesGrid>
    </div>
  );
}
