import type { Metadata } from "next";
import { X } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "RenewalAudit is an independent contract and subscription audit service. We turn scattered documents into organized, source-referenced results — no software, no accounts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        intro={about.intro}
      />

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
