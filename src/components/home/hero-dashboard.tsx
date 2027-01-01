import { BellRing, CircleCheck, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LogoMark } from "@/components/site/logo";
import { sampleReport } from "@/content/sample-report";
import { cn } from "@/lib/utils";

/**
 * Realistic "Renewal & Deadline Report" dashboard mockup for the hero.
 * Shows contract, cost, renewal date, cancellation notice date, source
 * reference, and priority — the six things every audit delivers.
 * All data is illustrative demo data from the sample report.
 */

const priorities = [
  { label: "High", className: "bg-red-50 text-red-700" },
  { label: "Medium", className: "bg-amber-100 text-amber-800" },
  { label: "Verify", className: "bg-blue-50 text-blue-700" },
  { label: "Low", className: "bg-navy-50 text-navy-500" },
] as const;

export function HeroDashboard() {
  const rows = sampleReport.renewalTable.rows;

  return (
    <div
      aria-label="Preview of the RenewalAudit report — illustrative demo data"
      className="overflow-hidden rounded-2xl border border-mist bg-white shadow-xl shadow-navy/10"
    >
      {/* App header */}
      <div className="flex items-center gap-3 border-b border-mist bg-navy-50/70 px-4 py-3">
        <LogoMark className="h-7 w-7" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-navy">
            Renewal &amp; Deadline Report
          </p>
          <p className="text-[11px] text-slate-500">18 records · 4 upcoming</p>
        </div>
        <Badge variant="amber">Demo Data</Badge>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr] gap-2 border-b border-mist bg-mist/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        <span>Service</span>
        <span>Cost</span>
        <span className="text-right">Renews</span>
        <span className="text-right">Notice by</span>
      </div>

      {/* Rows */}
      <ul>
        {rows.map((row, index) => (
          <li
            key={row.service}
            className={cn(
              "grid grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr] items-center gap-2 border-b border-mist/60 px-4 py-2.5 text-xs last:border-0",
              index === 0 &&
                "border-l-[3px] border-l-amber-500 bg-amber-50/50",
            )}
          >
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 font-semibold text-navy">
                {index === 0 && (
                  <BellRing
                    className="h-3.5 w-3.5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                )}
                <span className="truncate">{row.service}</span>
              </span>
              <span className="block truncate font-mono text-[10px] text-slate-400">
                {index === 0
                  ? "Contract, p. 4"
                  : index === 1
                    ? "Order form §3"
                    : index === 2
                      ? "Invoice #1182"
                      : "Contract, p. 2"}
              </span>
            </span>
            <span className="font-medium text-navy">
              {index === 0
                ? "$1,680/yr"
                : index === 1
                  ? "$2,400/yr"
                  : index === 2
                    ? "$3,600/yr"
                    : "$1,200/yr"}
            </span>
            <span className="text-right text-slate-600">{row.renewalDate}</span>
            <span className="flex items-center justify-end gap-1.5">
              <span className="font-medium text-navy">{row.noticeBy}</span>
              <span
                className={cn(
                  "hidden rounded-full px-1.5 py-0.5 text-[9px] font-bold sm:inline-block",
                  priorities[index].className,
                )}
              >
                {priorities[index].label}
              </span>
            </span>
          </li>
        ))}
      </ul>

      {/* Status footer */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-mist bg-navy-50/60 px-4 py-2.5 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <CircleCheck
            className="h-3.5 w-3.5 text-accent-dark"
            aria-hidden="true"
          />
          Every data point source-referenced
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          Unconfirmed data marked
        </span>
        <span className="ml-auto text-slate-400">Illustrative data</span>
      </div>
    </div>
  );
}
