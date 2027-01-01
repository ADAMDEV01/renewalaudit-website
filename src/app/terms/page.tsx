import type { Metadata } from "next";
import { termsOfService } from "@/content/legal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "RenewalAudit service terms covering scope, quotations, payment, delivery, confidentiality and the limits of commercial document reviews.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-mist bg-mist/40">
        <div className="mx-auto max-w-3xl px-4 py-12 md:py-16 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">{termsOfService.title}</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: {termsOfService.lastUpdated}</p>
        </div>
      </section>
      <section aria-label="Terms of service content">
        <div className="mx-auto max-w-3xl px-4 py-12 md:py-16 lg:px-8">
          <div className="mb-10 rounded-xl border border-mist bg-mist/40 p-5">
            <p className="text-sm leading-relaxed text-slate-700">
              Submitting a request does not create a purchase obligation. We confirm the service scope, total price, payment instructions and file-transfer arrangements in writing before paid work begins.
            </p>
          </div>
          <div className="space-y-10">
            {termsOfService.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-semibold text-navy">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm leading-relaxed text-slate-600">{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-mist bg-mist/40 p-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <p className="rounded-xl border border-mist bg-white p-5 text-sm leading-relaxed text-slate-600">
              Contact us at <a href={`mailto:${site.contactEmail}`} className="font-medium text-accent-dark hover:underline">{site.contactEmail}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
