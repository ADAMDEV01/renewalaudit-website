import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileQuestion, X } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  packages,
  pricingIntro,
  pricingNotes,
  type PricingPackage,
} from "@/content/pricing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "One-time pricing in USD: Starter $100, Business $175, Complete $300, or a custom quote for more than 50 documents. No subscriptions — you buy the review, not the software.",
  alternates: { canonical: "/pricing" },
};

function PackageCard({ pkg }: { pkg: PricingPackage }) {
  const isCustom = pkg.id === "custom";
  return (
    <li
      id={isCustom ? "custom" : undefined}
      className={cn(
        "relative flex scroll-mt-24 flex-col rounded-xl border bg-white p-6 md:p-7",
        pkg.recommended
          ? "border-accent-dark shadow-md ring-1 ring-accent-dark/20"
          : "border-mist",
      )}
    >
      {pkg.recommended && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
          Recommended
        </Badge>
      )}
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        {pkg.name}
      </h3>
      <p className="mt-3 text-4xl font-bold text-navy">
        {pkg.price !== null ? (
          <>
            ${pkg.price}
            <span className="ml-1.5 text-sm font-normal text-slate-400">
              one-time
            </span>
          </>
        ) : (
          "Custom"
        )}
      </p>
      <p className="mt-1 text-sm text-slate-500">{pkg.tagline}</p>
      <p className="mt-3 inline-flex w-fit rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy">
        {pkg.documentLimit}
      </p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href={`/request-audit?package=${pkg.id}`}
        className={cn(
          buttonVariants({ variant: pkg.recommended ? "default" : "outline" }),
          "mt-7 w-full",
        )}
      >
        {isCustom ? "Request a Custom Quote" : `Choose ${pkg.name}`}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </li>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow={pricingIntro.eyebrow}
        title={pricingIntro.title}
        intro={pricingIntro.subtitle}
      />

      <section aria-label="Packages">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20 lg:px-8">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </ul>

          {/* Common terms */}
          <div className="mx-auto mt-14 max-w-3xl rounded-xl border border-mist bg-white p-6 md:p-8">
            <h2 className="text-lg font-semibold text-navy">
              Common terms for every package
            </h2>
            <ul className="mt-4 space-y-3">
              {pricingNotes.terms.map((term) => (
                <li key={term} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed">{term}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not included */}
          <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-mist bg-mist/40 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-navy">
              <FileQuestion
                className="h-5 w-5 text-slate-400"
                aria-hidden="true"
              />
              Not included (in any package)
            </h2>
            <ul className="mt-4 space-y-3">
              {pricingNotes.notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-10 text-center text-sm leading-relaxed text-slate-500">
            Not sure which package fits? Submit a request with your rough
            document count and we will recommend the right fit with your
            quotation.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Ready when you are."
        subtitle="Tell us about your business and the documents you want reviewed — it takes about two minutes."
        buttonLabel="Request an Audit"
        href="/request-audit"
      />
    </>
  );
}
