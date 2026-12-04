"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Search" },
];

export function SiteHeader() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background">
            <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center justify-between px-4 sm:px-10">
                <nav className="flex items-center gap-6">
                    <Link href="/" className="text-[15px] font-bold tracking-tight text-foreground">
                        MovieLog
                    </Link>
                    <div className="flex items-center gap-5">
                        {links.map((link) => {
                            const active =
                                link.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(link.href);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "text-sm transition-colors",
                                        active
                                            ? "text-foreground"
                                            : "text-muted-foreground hover:text-foreground",
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                </nav>
                <Button variant="outline" size="sm">
                    Sign in
                </Button>
            </div>
        </header>
    );
}
