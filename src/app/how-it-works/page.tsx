import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, FileQuestion } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { ProcessTimeline } from "@/components/site/process-timeline";
import { buttonVariants } from "@/components/ui/button";
import { howItWorks } from "@/content/how-it-works";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "From scattered documents to a clear plan: submit your request, receive your quotation, share documents securely, and get organized, source-referenced audit results within 3 business days.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow={howItWorks.eyebrow}
        title={howItWorks.title}
        intro={howItWorks.intro}
      />

      {/* Timeline with per-step detail */}
      <section aria-labelledby="hiw-steps-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
          <h2 id="hiw-steps-heading" className="sr-only">
            The four steps
          </h2>

          <ProcessTimeline
            steps={howItWorks.steps}
            ariaLabel="How it works — four steps"
            renderStep={(step) => (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-slate-500">
                  {step.summary}
                </p>
                {step.youProvide.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      You provide
                    </p>
                    <ul className="mt-2 space-y-2">
                      {step.youProvide.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-400"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    We do
                  </p>
                  <ul className="mt-2 space-y-2">
                    {step.weDo.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-dark"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={step.cta.href}
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-accent-dark hover:underline"
                >
                  {step.cta.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          />

          <div className="mx-auto mt-10 flex max-w-3xl items-start gap-3.5 rounded-xl border border-mist bg-mist/40 p-5">
            <Clock
              className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed">
              <strong className="font-semibold text-navy">
                {howItWorks.turnaround.title}:
              </strong>{" "}
              {howItWorks.turnaround.text}
            </p>
          </div>
        </div>
      </section>

      {/* Practical details */}
      <section aria-labelledby="hiw-logistics-heading" className="bg-mist/40">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              {howItWorks.logistics.eyebrow}
            </p>
            <h2
              id="hiw-logistics-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl"
            >
              {howItWorks.logistics.title}
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {howItWorks.logistics.items.map((item) => (
              <li
                key={item.question}
                className="rounded-xl border border-mist bg-white p-6"
              >
                <h3 className="flex items-start gap-2.5 text-base font-semibold text-navy">
                  <FileQuestion
                    className="mt-0.5 h-5 w-5 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {item.answer}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center">
            <Link
              href={howItWorks.logistics.pricingLink.href}
              className={buttonVariants({ variant: "outline" })}
            >
              {howItWorks.logistics.pricingLink.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBanner
        title={howItWorks.cta.title}
        subtitle={howItWorks.cta.subtitle}
        buttonLabel={howItWorks.cta.buttonLabel}
        href={howItWorks.cta.href}
      />
    </>
  );
}
