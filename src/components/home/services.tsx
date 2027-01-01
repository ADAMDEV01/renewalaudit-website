import { Package } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/content/home";

export function Services() {
  return (
    <section aria-labelledby="services-heading" className="bg-mist/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="services-heading"
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />
        <ul className="grid gap-4 md:grid-cols-2">
          {services.items.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col rounded-xl border border-mist bg-white p-6 md:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light">
                  <item.icon
                    className="h-5 w-5 text-accent-dark"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="text-base font-semibold text-navy">
                  <span className="mr-2 font-mono text-xs font-semibold text-slate-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {item.description}
              </p>
              <p className="mt-4 flex items-start gap-2.5 rounded-lg bg-accent-light/60 p-3 text-sm leading-relaxed text-navy">
                <Package
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                  aria-hidden="true"
                />
                {item.result}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
