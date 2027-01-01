import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="bg-mist/40">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center md:py-28 lg:px-8">
        <p className="font-mono text-sm font-semibold text-accent-dark">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 leading-relaxed">
          The link may be outdated — or the page may have been renewed into
          something else.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/request-audit"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Request an Audit
          </Link>
        </div>
      </div>
    </section>
  );
}
