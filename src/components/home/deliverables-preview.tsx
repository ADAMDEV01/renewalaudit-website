import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { deliverablesPreview } from "@/content/home";

/**
 * Small illustrative thumbnails of the three deliverable formats:
 * PDF report, Excel register, and calendar file.
 */

function PdfThumb() {
  return (
    <div className="flex h-28 w-full items-stretch gap-2 p-4">
      <div className="flex w-24 flex-col gap-1.5 rounded-lg border border-mist bg-white p-3 shadow-sm">
        <div className="h-2 w-14 rounded bg-navy/90" />
        <div className="h-1.5 w-full rounded bg-mist" />
        <div className="h-1.5 w-full rounded bg-mist" />
        <div className="h-1.5 w-2/3 rounded bg-mist" />
        <div className="mt-1 h-2 w-8 rounded bg-amber-300" />
        <div className="h-1.5 w-full rounded bg-mist" />
        <div className="h-1.5 w-3/4 rounded bg-mist" />
      </div>
      <div className="flex w-20 flex-col justify-between py-3 opacity-70">
        <div className="h-1.5 w-full rounded bg-mist" />
        <div className="h-1.5 w-5/6 rounded bg-mist" />
        <div className="h-1.5 w-full rounded bg-mist" />
        <div className="h-1.5 w-2/3 rounded bg-mist" />
        <div className="h-1.5 w-full rounded bg-mist" />
      </div>
    </div>
  );
}

function XlsxThumb() {
  return (
    <div className="flex h-28 w-full flex-col gap-1 p-4">
      <div className="rounded-lg border border-mist bg-white p-2 shadow-sm">
        <div className="grid grid-cols-6 gap-0.5">
          {Array.from({ length: 30 }).map((_, index) => (
            <div
              key={index}
              className={
                index < 6
                  ? "h-2.5 rounded-sm bg-navy/85"
                  : index < 12
                    ? "h-2.5 rounded-sm bg-mist"
                    : index % 6 === 4
                      ? "h-2.5 rounded-sm bg-accent/30"
                      : "h-2.5 rounded-sm bg-navy-50"
              }
            />
          ))}
        </div>
      </div>
      <div className="flex justify-end pr-4">
        <div className="h-2.5 w-16 rounded-sm bg-mist" />
      </div>
    </div>
  );
}

function IcsThumb() {
  return (
    <div className="flex h-28 w-full items-start justify-center gap-3 p-4">
      <div className="flex w-28 flex-col overflow-hidden rounded-lg border border-mist bg-white shadow-sm">
        <div className="flex items-center justify-between bg-navy px-2 py-1">
          <span className="h-1.5 w-8 rounded bg-white/30" />
          <span className="h-1.5 w-5 rounded bg-white/20" />
        </div>
        <div className="grid grid-cols-7 gap-0.5 p-1.5">
          {Array.from({ length: 21 }).map((_, index) => (
            <div
              key={index}
              className={
                index === 9 || index === 16
                  ? "h-2.5 rounded-sm bg-accent"
                  : index === 3
                    ? "h-2.5 rounded-sm bg-navy-500/70"
                    : "h-2.5 rounded-sm bg-navy-50"
              }
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-1.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-500">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Renewal
        </span>
        <span className="inline-flex items-center gap-1.5 text-[10px] text-slate-500">
          <span
            className="h-2 w-2 rounded-full bg-navy-500"
            aria-hidden="true"
          />
          Notice date
        </span>
      </div>
    </div>
  );
}

const thumbs = {
  pdf: <PdfThumb />,
  xlsx: <XlsxThumb />,
  ics: <IcsThumb />,
} as const;

export function DeliverablesPreview() {
  return (
    <section aria-labelledby="deliverables-preview-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="deliverables-preview-heading"
          eyebrow={deliverablesPreview.eyebrow}
          title={deliverablesPreview.title}
          subtitle={deliverablesPreview.subtitle}
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {deliverablesPreview.items.map((item) => (
            <li key={item.title}>
              <Link
                href={deliverablesPreview.href}
                className="group block overflow-hidden rounded-xl border border-mist bg-white transition-colors hover:border-accent-dark/40"
              >
                <div className="border-b border-mist bg-mist/30">
                  {thumbs[item.kind]}
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link
            href={deliverablesPreview.href}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-dark hover:underline"
          >
            {deliverablesPreview.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
