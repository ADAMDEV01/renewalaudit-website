import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  headingId,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  /** Should match the section's aria-labelledby value. */
  headingId?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-12 flex max-w-2xl flex-col gap-4 md:mb-16",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className="text-3xl font-bold tracking-tight text-navy md:text-4xl"
      >
        {title}
      </h2>
      {subtitle && <p className="text-base leading-relaxed md:text-lg">{subtitle}</p>}
    </div>
  );
}
