import React from 'react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NotFound = () => {
    return (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground">
                404
            </p>
            <h1 className="mt-3 text-[28px] leading-9 font-bold tracking-tight">Page not found</h1>
            <p className="mt-3 w-full max-w-[400px] text-sm text-muted-foreground">
                We couldn’t find that movie or user. The link may be broken, or the page may have been removed.
            </p>
            <Link
                href="/"
                className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-6 h-10 rounded-md bg-[#ffcc00] px-4 text-black hover:bg-[#e6b800]",
                )}
            >
                Back to Home
            </Link>
        </div>
    );
};

export default React.memo(NotFound);