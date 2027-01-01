import type { Metadata } from "next";
import { FileWarning } from "lucide-react";
import { legalDraftNotice, termsOfService } from "@/content/legal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms of the RenewalAudit one-time contract and subscription review service — scope, payment and deposit, turnaround, and limits. (Draft — pending review.)",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-mist bg-mist/40">
        <div className="mx-auto max-w-3xl px-4 py-12 md:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">
            {termsOfService.title}
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: {termsOfService.lastUpdated}
          </p>
        </div>
      </section>

      <section aria-label="Terms of service content">
        <div className="mx-auto max-w-3xl px-4 py-12 md:py-16 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <FileWarning
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-amber-800">
              {legalDraftNotice}
            </p>
          </div>

          <div className="space-y-10">
            {termsOfService.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-semibold text-navy">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-relaxed text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-mist bg-mist/40 p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <p className="rounded-xl border border-mist bg-white p-5 text-sm leading-relaxed text-slate-600">
              Contact us any time at{" "}
              <a
                href={`mailto:${site.contactEmail}`}
                className="font-medium text-accent-dark hover:underline"
              >
                {site.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
