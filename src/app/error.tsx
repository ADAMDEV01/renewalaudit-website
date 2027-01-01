"use client";

import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Surface the digest for support purposes without exposing internals.
  console.error(error);

  return (
    <section aria-labelledby="error-heading" className="bg-mist/40">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center md:py-28 lg:px-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <CircleAlert className="h-8 w-8 text-red-500" aria-hidden="true" />
        </span>
        <h1
          id="error-heading"
          className="mt-7 text-3xl font-bold tracking-tight text-navy md:text-4xl"
        >
          Something went wrong.
        </h1>
        <p className="mt-4 leading-relaxed">
          The page hit an unexpected error — it has been logged, and your data
          was not affected. Please try again.
        </p>
        {error.digest && (
          <p className="mt-2 font-mono text-xs text-slate-400">
            Reference: {error.digest}
          </p>
        )}
        <div className="mt-9 flex justify-center">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
        </div>
      </div>
    </section>
  );
}
