import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { finalCta } from "@/content/home";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-navy">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2
            id="final-cta-heading"
            className="text-3xl font-bold tracking-tight text-white md:text-4xl"
          >
            {finalCta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-100 md:text-lg">
            {finalCta.subtitle}
          </p>
          <div className="mt-9">
            <Link
              href={finalCta.href}
              className={buttonVariants({ variant: "inverse", size: "lg" })}
            >
              {finalCta.buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
