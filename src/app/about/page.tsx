import type { Metadata } from "next";
import { Check, ClipboardList, X } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why this service exists, how we review your documents, our accuracy standards, our limits, and how your files are handled — the honest version.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} intro={about.intro} />

      <section aria-label="About RenewalAudit">
        <div className="mx-auto max-w-3xl px-4 py-14 md:py-20 lg:px-8">
          <div className="space-y-12">
            {about.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-xl font-semibold text-navy md:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 leading-relaxed text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}

                {"method" in section && section.method && (
                  <ol className="mt-5 space-y-3 rounded-xl border border-mist bg-white p-5">
                    {section.method.map((step, index) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-light font-mono text-[11px] font-bold text-accent-dark">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm leading-relaxed text-slate-600">
                          <strong className="font-semibold text-navy">
                            {step.split(" — ")[0]}
                          </strong>
                          {step.includes(" — ")
                            ? ` — ${step.split(" — ").slice(1).join(" — ")}`
                            : ""}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}

                {"limitations" in section && section.limitations && (
                  <ul className="mt-5 space-y-3 rounded-xl border border-mist bg-mist/40 p-5">
                    {section.limitations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="flex items-start gap-3 rounded-xl border border-mist bg-accent-light/50 p-5">
              <Check
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-navy">
                <ClipboardList
                  className="mr-1 inline h-4 w-4"
                  aria-hidden="true"
                />
                Every claim in your deliverables carries a source reference.
                If we could not verify something, it is marked unconfirmed.
                That is the standard we hold ourselves to.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="operator-heading" className="bg-mist/40">
        <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
          <div className="rounded-xl border border-mist bg-white p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">Who runs RenewalAudit</p>
            <h2 id="operator-heading" className="mt-3 text-2xl font-bold tracking-tight text-navy">Adam Gomaa Hassan</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">RenewalAudit is run as an independent service. You communicate directly with the person coordinating your review, and the agreed scope, deliverables and price are confirmed in writing before paid work begins.</p>
            <p className="mt-4 text-sm"><a href="mailto:admjmhh40@gmail.com" className="font-medium text-accent-dark hover:underline">Contact the operator</a></p>
          </div>
        </div>
      </section>

      <CtaBanner
        title={about.cta.title}
        subtitle={about.cta.subtitle}
        buttonLabel={about.cta.buttonLabel}
        href={about.cta.href}
      />
    </>
  );
}
