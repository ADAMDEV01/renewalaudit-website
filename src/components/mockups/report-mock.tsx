import { CircleAlert, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { sampleReport } from "@/content/sample-report";
import { cn } from "@/lib/utils";

/**
 * HTML/CSS mockup of the audit-report deliverable — a document-style
 * preview with flagged findings and source references.
 */
export function ReportMock({ className }: { className?: string }) {
  const { findings } = sampleReport.reportPreview;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-mist bg-white shadow-sm",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-mist px-5 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            RenewalAudit — Sample
          </p>
          <p className="mt-1 text-base font-semibold text-navy">
            Renewal &amp; Deadline Report
          </p>
        </div>
        <Badge variant="amber">Demo Data</Badge>
      </div>

      <div className="divide-y divide-mist/70">
        {findings.map((finding) => (
          <article key={finding.heading} className="px-5 py-4">
            <div className="flex items-start gap-2.5">
              {finding.flag === "high" ? (
                <TriangleAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
              ) : (
                <CircleAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-navy">
                  {finding.heading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {finding.text}
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-slate-400">
                  Source: {finding.source}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-mist bg-navy-50/60 px-5 py-2.5">
        <span className="text-[11px] text-slate-500">
          18 records reviewed — illustrative data
        </span>
        <span className="font-mono text-[10px] text-slate-400">p. 1 / 6</span>
      </div>
    </div>
  );
}
