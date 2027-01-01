import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { security } from "@/content/home";

export function Security() {
  return (
    <section aria-labelledby="security-heading" className="bg-mist/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="security-heading"
          eyebrow={security.eyebrow}
          title={security.title}
          subtitle={security.subtitle}
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {security.items.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-4 rounded-xl border border-mist bg-white p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-light">
                <item.icon
                  className="h-5 w-5 text-accent-dark"
                  aria-hidden="true"
                />
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link
            href={security.policyLink.href}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-dark hover:underline"
          >
            {security.policyLink.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
