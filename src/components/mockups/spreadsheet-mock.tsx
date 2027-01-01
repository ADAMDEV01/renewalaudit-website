import { Badge } from "@/components/ui/badge";
import { StatusChip } from "@/components/mockups/status-chip";
import { sampleReport } from "@/content/sample-report";
import { cn } from "@/lib/utils";

/**
 * HTML/CSS mockup of the contract-register spreadsheet deliverable.
 * Renders an excerpt of the illustrative demo register.
 */
export function SpreadsheetMock({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const rows = compact
    ? sampleReport.registerPreview.rows.slice(0, 4)
    : sampleReport.registerPreview.rows;
  const columns = sampleReport.registerPreview.columns;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-mist bg-white shadow-sm",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-mist bg-navy-50 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </span>
        <span className="truncate font-mono text-xs text-navy-500">
          contract-register.xlsx
        </span>
        <Badge variant="amber" className="ml-auto">
          Demo Data
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead>
            <tr className="border-b border-mist bg-mist/50">
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="whitespace-nowrap px-3 py-2.5 font-semibold text-navy"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.id}
                className={cn(
                  "border-b border-mist/70 last:border-0",
                  index % 2 === 1 && "bg-navy-50/50",
                )}
              >
                <td className="px-3 py-2.5 font-mono text-navy-500">
                  {row.id}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-navy">
                  {row.service}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-slate-500">
                  {row.term}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 font-medium text-navy">
                  {row.cost}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5">{row.renews}</td>
                <td className="whitespace-nowrap px-3 py-2.5 font-medium text-navy">
                  {row.noticeBy}
                </td>
                <td className="whitespace-nowrap px-3 py-2.5">
                  <StatusChip status={row.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-slate-500">
                  {row.source}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="border-t border-mist bg-navy-50/50 px-4 py-2 text-[11px] text-slate-500">
        Showing {rows.length} of 18 records — illustrative data
      </p>
    </div>
  );
}
