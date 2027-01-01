import { Clock } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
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

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-xl border border-mist bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-light font-mono text-sm font-bold text-accent-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < process.steps.length - 1 && (
                  <span
                    className="absolute -right-3 top-9 hidden h-px w-6 bg-navy-100 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="mt-4 text-base font-semibold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-10 flex max-w-3xl items-start gap-3.5 rounded-xl border border-mist bg-mist/40 p-5">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden="true" />
          <p className="text-sm leading-relaxed">{process.turnaroundNote}</p>
        </div>
      </div>
    </section>
  );
}
