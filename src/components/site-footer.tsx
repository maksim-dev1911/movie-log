import { Separator } from "@/components/ui/separator";
import {NavLink} from "@/components/nav-link";

export function SiteFooter() {
    return (
        <footer>
            <Separator />
            <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-6 sm:px-10">
                <NavLink href="/about" label="About" />
                <p className="text-sm text-muted-foreground">Movie data from TMDB</p>
            </div>
        </footer>
    );
}
