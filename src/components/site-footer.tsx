import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
    return (
        <footer>
            <Separator />
            <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-6 sm:px-10">
                <Link
                    href="/about"
                    className="text-sm font-medium underline underline-offset-4"
                >
                    About
                </Link>
                <p className="text-sm text-muted-foreground">Movie data from TMDB</p>
            </div>
        </footer>
    );
}
