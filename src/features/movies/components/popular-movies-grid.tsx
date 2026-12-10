import type { ReactNode } from "react";

export function PopularMoviesGrid({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="popular-movies-title">
      <h1
        id="popular-movies-title"
        className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl"
      >
        Popular movies
      </h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
        {children}
      </div>
    </section>
  );
}
