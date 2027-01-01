import { Clock } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { ProcessTimeline } from "@/components/site/process-timeline";
import { process } from "@/content/home";

export function Process() {
  return (
    <section aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="process-heading"
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
        />

        <ProcessTimeline
          steps={process.steps}
          ariaLabel="How it works — four steps"
          renderStep={(step) => (
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {step.description}
            </p>
          )}
        />

        <div className="mx-auto mt-10 flex max-w-3xl items-start gap-3.5 rounded-xl border border-mist bg-mist/40 p-5">
          <Clock
            className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed">{process.turnaroundNote}</p>
        </div>
      </div>
    </section>
  );
}
