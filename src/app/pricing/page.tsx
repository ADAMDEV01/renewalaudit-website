import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  FileQuestion,
  Info,
  X,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  comparisonRows,
  packages,
  pricingFaq,
  pricingIntro,
  pricingNotes,
  valueSection,
  type PricingPackage,
} from "@/content/pricing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Before You Sign pre-signature reviews are $49 per contract. Renewal Audit packages are one-time: Starter $100, Business $175, Complete $300, or a custom quote.",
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
          ? "border-accent-dark shadow-md ring-1 ring-accent-dark/20 lg:-my-3 lg:py-10"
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
          buttonVariants({
            variant: pkg.recommended ? "default" : "outline",
          }),
          "mt-7 w-full",
        )}
      >
        {isCustom ? "Request a Custom Quote" : `Choose ${pkg.name}`}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </li>
  );
}

function ComparisonCell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <Check
        className="mx-auto h-4 w-4 text-accent-dark"
        aria-label="Included"
      />
    );
  }
  if (value === false) {
    return (
      <span className="text-slate-300" aria-label="Not included">
        —
      </span>
    );
  }
  return <span className="text-sm font-medium text-navy">{value}</span>;
}

/** Small wrapper so cells can be marked up cleanly. */
function ComparisonCellWrapper({ value }: { value: boolean | string }) {
  return (
    <td className="px-5 py-3.5 text-center">
      <ComparisonCell value={value} />
    </td>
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

      {/* Package cards */}
      <section aria-label="Packages">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-18 lg:px-8">
          <ul className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Free review and negotiation support" className="pb-12">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 lg:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-accent-dark/30 bg-accent-light/30 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">Start here</p>
            <h2 className="mt-2 text-xl font-bold text-navy">Free 2-document review</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{pricingNotes.freeReview}</p>
            <Link href="/request-audit" className={cn(buttonVariants(), "mt-5")}>Request your free review <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="rounded-xl border border-mist bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">Optional add-on</p>
            <h2 className="mt-2 text-xl font-bold text-navy">{pricingNotes.negotiation.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{pricingNotes.negotiation.text}</p>
            <p className="mt-3 text-xs text-slate-500">This is separate from the fixed-price audit packages.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="before-sign-pricing" className="pb-14">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-accent-dark/25 bg-mist/35 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">Before you commit</p>
              <h2 id="before-sign-pricing" className="mt-2 text-2xl font-bold text-navy">Before You Sign — $49 per contract</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">A one-page commercial review before signing a new agreement or accepting a renewal: auto-renewal and notice dates, price increase conditions, minimum term and seat commitments, total cost, plus supplier questions and a ready-to-send email.</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">Commercial terms review only, not legal advice. Complex legal clauses or significant commitments should be reviewed by a qualified lawyer.</p>
            </div>
            <Link href="/before-you-sign" className={cn(buttonVariants({ size: "lg" }), "whitespace-nowrap")}>Explore Before You Sign <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section aria-labelledby="comparison-heading" className="bg-mist/40">
        <div className="mx-auto max-w-4xl px-4 py-14 md:py-20 lg:px-8">
          <h2
            id="comparison-heading"
            className="text-center text-2xl font-bold tracking-tight text-navy md:text-3xl"
          >
            Every Deliverable, Compared
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
            Exactly what each package includes — no hidden tiers, no
            “contact us for details”.
          </p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-mist bg-white shadow-sm">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-mist bg-navy-50/60">
                  <th scope="col" className="px-5 py-3.5 font-semibold text-navy">
                    Deliverable
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-navy">
                    Starter
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-navy">
                    Business
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-navy">
                    Complete
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.deliverable}
                    className="border-b border-mist/70 last:border-0"
                  >
                    <td className="px-5 py-3.5 font-medium text-navy">
                      {row.deliverable}
                    </td>
                    <ComparisonCellWrapper value={row.starter} />
                    <ComparisonCellWrapper value={row.business} />
                    <ComparisonCellWrapper value={row.complete} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            * Target turnaround — 3 business days after all required files are
            received, depending on volume and complexity.
          </p>
        </div>
      </section>

      {/* Value section */}
      <section aria-labelledby="value-heading">
        <div className="mx-auto max-w-4xl px-4 py-14 md:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              {valueSection.eyebrow}
            </p>
            <h2
              id="value-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl"
            >
              {valueSection.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed md:text-lg">
              {valueSection.subtitle}
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {valueSection.items.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-mist bg-white p-6"
              >
                <h3 className="text-base font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Payment + terms + exclusions */}
      <section aria-label="Payment and terms" className="bg-mist/40">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 md:py-20 lg:px-8">
          <div className="rounded-xl border border-mist bg-white p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-semibold text-navy">
              <CreditCard
                className="h-5 w-5 text-slate-400"
                aria-hidden="true"
              />
              {pricingNotes.payment.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              {pricingNotes.payment.text}
            </p>
          </div>

          <div className="rounded-xl border border-mist bg-white p-6 md:p-8">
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

          <div className="rounded-xl border border-mist bg-white p-6 md:p-8">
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

          <p className="flex items-start gap-2.5 rounded-xl border border-mist bg-white p-5 text-sm leading-relaxed text-slate-600">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            Not sure which package fits? Submit a request with your rough
            document count and we will recommend the right fit with your
            quotation — or ask for the custom option below.
          </p>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section aria-labelledby="pricing-faq-heading">
        <div className="mx-auto max-w-3xl px-4 py-14 md:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              {pricingFaq.eyebrow}
            </p>
            <h2
              id="pricing-faq-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl"
            >
              {pricingFaq.title}
            </h2>
          </div>
          <Accordion
            type="single"
            collapsible
            className="mt-10 space-y-3"
          >
            {pricingFaq.items.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-8 text-center">
            <Link
              href="/request-audit?package=starter"
              className={buttonVariants({ variant: "outline" })}
            >
              Start with any package — you can adjust later
            </Link>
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
