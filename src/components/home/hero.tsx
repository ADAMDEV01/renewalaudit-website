import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HeroDashboard } from "@/components/home/hero-dashboard";
import { hero } from "@/content/home";

export function Hero() {
  return (
    <section className="border-b border-mist bg-gradient-to-b from-mist/60 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: outcome-led copy */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-navy md:text-5xl xl:text-[3.4rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
              <Link
                href={hero.primaryCta.href}
                className={buttonVariants({ size: "lg" })}
              >
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                {hero.secondaryCta.label}
              </Link>
            </div>

            <ul className="mt-8 space-y-2.5">
              {hero.trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <Check
                    className="h-4 w-4 shrink-0 text-accent-dark"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-slate-600">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: realistic report dashboard */}
          <HeroDashboard />
        </div>

        {/* Highlights strip */}
        <ul className="mt-14 grid gap-4 border-t border-mist pt-10 sm:grid-cols-3">
          {hero.highlights.map((highlight) => (
            <li key={highlight.title} className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-light">
                <highlight.icon
                  className="h-5 w-5 text-accent-dark"
                  aria-hidden="true"
                />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-navy">
                  {highlight.title}
                </h2>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-500">
                  {highlight.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
