import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type DayCell = {
  day: number | null;
  event?: { label: string; kind: "renewal" | "notice" };
};

/**
 * HTML/CSS mockup of the renewal-calendar deliverable.
 * March layout is hardcoded illustrative data (March 1 falls on a Monday).
 */
const weeks: DayCell[][] = [
  [
    { day: null },
    { day: 1 },
    { day: 2, event: { label: "CRM Platform", kind: "renewal" } },
    { day: 3, event: { label: "Cloud notice", kind: "notice" } },
    { day: 4 },
    { day: 5 },
    { day: 6 },
  ],
  [
    { day: 7 },
    { day: 8 },
    { day: 9 },
    { day: 10 },
    { day: 11 },
    { day: 12 },
    { day: 13 },
  ],
  [
    { day: 14 },
    { day: 15 },
    { day: 16 },
    { day: 17 },
    { day: 18, event: { label: "Cloud Service", kind: "renewal" } },
    { day: 19 },
    { day: 20 },
  ],
  [
    { day: 21 },
    { day: 22 },
    { day: 23 },
    { day: 24 },
    { day: 25 },
    { day: 26 },
    { day: 27, event: { label: "Team Messaging", kind: "renewal" } },
  ],
  [
    { day: 28 },
    { day: 29 },
    { day: 30 },
    { day: 31 },
    { day: null },
    { day: null },
    { day: null },
  ],
];

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function CalendarMock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-mist bg-white shadow-sm",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-mist bg-navy-50 px-4 py-2.5">
        <span className="text-sm font-semibold text-navy">March</span>
        <Badge variant="amber">Demo Data</Badge>
      </div>

      <div className="p-3">
        <div className="grid grid-cols-7 gap-1 text-center">
          {weekdays.map((weekday) => (
            <div
              key={weekday}
              className="py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
            >
              {weekday}
            </div>
          ))}
          {weeks.flat().map((cell, index) => (
            <div
              key={index}
              className={cn(
                "flex min-h-11 flex-col rounded-md border p-1 sm:min-h-14",
                cell.day === null
                  ? "border-transparent"
                  : "border-mist/70",
                cell.event && "border-accent-dark/30 bg-accent-light/40",
                cell.event?.kind === "notice" &&
                  "border-navy-100 bg-navy-50",
              )}
            >
              {cell.day !== null && (
                <span
                  className={cn(
                    "text-xs font-medium",
                    cell.event ? "text-navy" : "text-slate-500",
                  )}
                >
                  {cell.day}
                </span>
              )}
              {cell.event && (
                <span className="mt-0.5 hidden truncate text-[10px] font-medium leading-tight text-accent-dark sm:block">
                  {cell.event.label}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-mist pt-3 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            Renewal date
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-navy-500"
              aria-hidden="true"
            />
            Notice deadline
          </span>
          <span className="ml-auto text-slate-400">Illustrative data</span>
        </div>
      </div>
    </div>
  );
}
