import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

const suggestions = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Sample report", href: "/sample-report" },
  { label: "FAQ", href: "/faq" },
];

export default function NotFound() {
  return (
    <section className="bg-mist/40">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center md:py-28 lg:px-8">
        <p className="font-mono text-sm font-semibold text-accent-dark">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 leading-relaxed">
          The link may be outdated — or the page may have been renewed into
          something else.
        </p>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block rounded-full border border-mist bg-white px-4 py-1.5 text-sm font-medium text-navy transition-colors hover:border-accent-dark/40 hover:bg-accent-light/30"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
