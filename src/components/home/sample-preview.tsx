import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpreadsheetMock } from "@/components/mockups/spreadsheet-mock";
import { buttonVariants } from "@/components/ui/button";
import { samplePreview } from "@/content/home";

export function SamplePreview() {
  return (
    <section aria-labelledby="sample-preview-heading" className="bg-mist/40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
            {samplePreview.eyebrow}
          </p>
          <h2
            id="sample-preview-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl"
          >
            {samplePreview.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed md:text-lg">
            {samplePreview.subtitle}
          </p>
          <Link
            href={samplePreview.href}
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            {samplePreview.linkLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <SpreadsheetMock compact className="lg:-rotate-1" />
      </div>
    </section>
  );
}
