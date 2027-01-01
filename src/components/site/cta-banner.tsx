import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  href,
}: {
  title: string;
  subtitle?: string;
  buttonLabel: string;
  href: string;
}) {
  return (
    <section aria-labelledby="cta-banner-heading" className="bg-navy">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2
            id="cta-banner-heading"
            className="text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-navy-100 md:text-lg">
              {subtitle}
            </p>
          )}
          <div className="mt-8">
            <Link
              href={href}
              className={buttonVariants({ variant: "inverse", size: "lg" })}
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
