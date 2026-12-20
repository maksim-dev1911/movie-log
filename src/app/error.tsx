"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground">
        ERROR
      </p>
      <h1 className="mt-3 text-[28px] leading-9 font-bold tracking-tight">
        Something went wrong
      </h1>
      <p className="mt-3 w-full max-w-[400px] text-sm text-muted-foreground">
        We couldn’t load the page right now. There might be a temporary issue
        with the server or your connection.
      </p>
      <Button
        size="lg"
        onClick={() => retry()}
        className="mt-6 h-10 cursor-pointer rounded-md px-4"
      >
        Try again
      </Button>
    </div>
  );
}
