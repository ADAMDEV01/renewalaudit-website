import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/home";

export function Hero() {
  return (
    <section className="border-b border-mist bg-gradient-to-b from-mist/60 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-28 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">
          {hero.eyebrow}
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-navy md:text-6xl md:leading-[1.1]">
          {hero.title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed md:text-lg">
          {hero.subtitle}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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

        <ul className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3 md:mt-20">
          {hero.highlights.map((highlight) => (
            <li
              key={highlight.title}
              className="flex flex-col items-center gap-2.5 rounded-xl border border-mist bg-white px-5 py-6 text-center shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light">
                <highlight.icon
                  className="h-5 w-5 text-accent-dark"
                  aria-hidden="true"
                />
              </span>
              <h2 className="text-sm font-semibold text-navy">
                {highlight.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-500">
                {highlight.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
