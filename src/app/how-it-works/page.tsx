import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { howItWorks } from "@/content/how-it-works";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "From scattered documents to a clear plan: submit your request, share your documents securely, and receive organized, source-referenced audit results within 3 business days.",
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

      {/* Detailed steps */}
      <section aria-labelledby="hiw-steps-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
          <h2 id="hiw-steps-heading" className="sr-only">
            The four steps
          </h2>
          <ol className="space-y-6">
            {howItWorks.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-mist bg-white p-6 md:p-8"
              >
                <div className="flex flex-col gap-5 md:flex-row md:gap-8">
                  <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-start">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light font-mono text-base font-bold text-accent-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {index < howItWorks.steps.length - 1 && (
                      <span
                        className="hidden h-10 w-px bg-mist md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed">{step.summary}</p>
                    <ul className="mt-4 space-y-2.5">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                            aria-hidden="true"
                          />
                          <span className="text-sm leading-relaxed text-slate-500">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>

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

      {/* Customer journey */}
      <section aria-labelledby="hiw-journey-heading" className="bg-mist/40">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              {howItWorks.journey.eyebrow}
            </p>
            <h2
              id="hiw-journey-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl"
            >
              {howItWorks.journey.title}
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorks.journey.stages.map((stage, index) => (
              <li
                key={stage.title}
                className="relative rounded-xl border border-mist bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-semibold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-sm text-slate-500">
            Questions about the process?{" "}
            <Link
              href="/faq"
              className="font-medium text-accent-dark hover:underline"
            >
              Check the FAQ
            </Link>{" "}
            or email us any time.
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
