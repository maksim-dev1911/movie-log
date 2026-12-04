import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {

    return (
        <div className="max-w-xl space-y-6">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">About MovieLog</h1>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                    <p>
                        MovieLog is a small place to keep track of the movies you watch. Find a film,
                        rate it from one to five stars, write a short review and save titles to your
                        watchlist for later.
                    </p>
                    <p>
                        It is a learning project built with Next.js, Tailwind CSS and shadcn/ui. Movie
                        information and images come from The Movie Database (TMDB).
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Data source</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex h-24 w-40 items-center justify-center rounded-lg border border-dashed bg-muted/40">
                        <Image
                            src="/tmdb-logo.svg"
                            alt="The Movie Database"
                            width={185}
                            height={133}
                            className="h-12 w-auto"
                        />
                    </div>
                    <p className="text-sm leading-relaxed">
                        This product uses the TMDB API but is not endorsed or certified by TMDB.
                    </p>
                    <a
                        href="https://www.themoviedb.org/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block text-sm underline underline-offset-4"
                    >
                        themoviedb.org
                    </a>
                </CardContent>
            </Card>
        </div>
    );
};

export default About;
