import { cn } from "@/lib/utils";

/**
 * RenewalAudit logo mark — a navy rounded square with an accent check.
 * `variant="footer"` renders the light version for dark backgrounds.
 */
export function LogoMark({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "footer";
}) {
  const background = variant === "footer" ? "#1A2B3F" : "#101C2C";
  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-hidden="true"
      className={cn("h-8 w-8 shrink-0", className)}
    >
      <rect width="32" height="32" rx="7" fill={background} />
      <path
        d="M9 16.5l4.2 4.2L23 11"
        stroke="#2C8C79"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "footer";
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark variant={variant} className={className} />
      <span
        className={cn(
          "text-lg font-bold tracking-tight",
          variant === "footer" ? "text-white" : "text-navy",
        )}
      >
        Renewal<span className="text-accent">Audit</span>
      </span>
    </span>
  );
}
