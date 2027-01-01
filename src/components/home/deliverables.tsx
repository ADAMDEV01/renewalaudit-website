import Link from "next/link";
import { ArrowRight, BookMarked, Check } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { SpreadsheetMock } from "@/components/mockups/spreadsheet-mock";
import { CalendarMock } from "@/components/mockups/calendar-mock";
import { ReportMock } from "@/components/mockups/report-mock";
import { deliverables } from "@/content/home";

export function Deliverables() {
  return (
    <section aria-labelledby="deliverables-heading" className="bg-mist/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="deliverables-heading"
          eyebrow={deliverables.eyebrow}
          title={deliverables.title}
          subtitle={deliverables.subtitle}
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.items.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-4 rounded-xl border border-mist bg-white p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-light">
                <item.icon
                  className="h-5 w-5 text-accent-dark"
                  aria-hidden="true"
                />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Mockups of the actual deliverable files */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <figure className="min-w-0">
            <SpreadsheetMock compact />
            <figcaption className="mt-3 text-center text-sm text-slate-500">
              Contract register — spreadsheet deliverable
            </figcaption>
          </figure>
          <figure className="min-w-0">
            <CalendarMock />
            <figcaption className="mt-3 text-center text-sm text-slate-500">
              Renewal calendar — importable file
            </figcaption>
          </figure>
          <figure className="min-w-0">
            <ReportMock />
            <figcaption className="mt-3 text-center text-sm text-slate-500">
              Audit report — deadline review
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-mist bg-white p-6 md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-light">
              <BookMarked
                className="h-5 w-5 text-accent-dark"
                aria-hidden="true"
              />
            </span>
            <div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed">
                    {deliverables.proofNote}
                  </p>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed">
                    {deliverables.packageNote}
                  </p>
                </li>
              </ul>
              <Link
                href={deliverables.sampleLink.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-dark hover:underline"
              >
                {deliverables.sampleLink.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
