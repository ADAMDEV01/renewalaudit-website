import { cn } from "@/lib/utils";
import type { RenewalStatus } from "@/content/sample-report";

const statusStyles: Record<RenewalStatus, string> = {
  Tracked: "bg-accent-light text-accent-dark",
  Review: "bg-amber-100 text-amber-800",
  Verify: "bg-blue-50 text-blue-700",
  Confirmed: "bg-navy-50 text-navy-500",
};

export function StatusChip({ status }: { status: RenewalStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}
