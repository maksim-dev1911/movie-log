import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/nav-link";

const links = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Search" },
];

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background">
            <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center justify-between px-4 sm:px-10">
                <nav className="flex items-center gap-6">
                    <Link href="/" className="text-[15px] font-bold tracking-tight text-foreground">
                        MovieLog
                    </Link>
                    <div className="flex items-center gap-5">
                        {links.map((link) => (
                            <NavLink
                                key={link.href}
                                href={link.href}
                                label={link.label}
                            />
                        ))}
                    </div>
                </nav>
                <Button variant="outline" size="sm">
                    Sign in
                </Button>
            </div>
        </header>
    );
}
