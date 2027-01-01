import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Numbered step cards connected by arrows — horizontal on desktop,
 * stacked vertically on mobile. Generic over the step type so pages can
 * render rich per-step content.
 */
export function ProcessTimeline<T extends { title: string }>({
  steps,
  ariaLabel,
  renderStep,
}: {
  steps: readonly T[];
  ariaLabel: string;
  renderStep: (step: T, index: number, isLast: boolean) => React.ReactNode;
}) {
  return (
    <ol
      role="list"
      aria-label={ariaLabel}
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li
            key={step.title}
            className={cn(
              "relative rounded-xl border border-mist bg-white p-6",
              // Vertical connector on mobile
              !isLast &&
                "after:absolute after:-bottom-4 after:left-1/2 after:h-4 after:w-px after:bg-navy-100 md:after:hidden",
            )}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-light font-mono text-sm font-bold text-accent-dark">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-base font-semibold text-navy">
                {step.title}
              </h3>
            </div>
            {renderStep(step, index, isLast)}

            {/* Arrow connector — desktop */}
            {!isLast && (
              <span
                className="absolute -right-5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-mist bg-white shadow-sm lg:flex"
                aria-hidden="true"
              >
                <ArrowRight className="h-3.5 w-3.5 text-accent-dark" />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
