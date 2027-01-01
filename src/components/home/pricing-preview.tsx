import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { packages, pricingNotes } from "@/content/pricing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "One-time pricing in USD: Starter $100, Business $175, Complete $300, or a custom quote for more than 50 documents. No subscriptions — you buy the review, not the software.",
  alternates: { canonical: "/pricing" },
};

export function PricingPreview() {
  const featured = packages.filter((pkg) => pkg.id !== "custom");

  return (
    <section aria-labelledby="pricing-preview-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="pricing-preview-heading"
          eyebrow="Pricing"
          title="Simple, One-Time Pricing"
          subtitle="You buy a review, not a subscription. One payment, one audit, ready-to-use results."
        />

        <ul className="grid gap-4 md:grid-cols-3">
          {featured.map((pkg) => (
            <li
              key={pkg.id}
              className={cn(
                "relative flex flex-col rounded-xl border bg-white p-6",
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
                ${pkg.price}
                <span className="ml-1 text-sm font-normal text-slate-400">
                  one-time
                </span>
              </p>
              <p className="mt-1 text-sm text-slate-500">{pkg.documentLimit}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {pkg.features.slice(0, 2).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-dark hover:underline"
              >
                Full details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-slate-500">
          {pricingNotes.customCard.title}{" "}
          <Link
            href="/pricing#custom"
            className="font-medium text-accent-dark hover:underline"
          >
            Get a custom quote
          </Link>
        </p>
      </div>
    </section>
  );
}
