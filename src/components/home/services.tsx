import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/content/home";

export function Services() {
  return (
    <section aria-labelledby="services-heading">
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
              className="flex gap-5 rounded-xl border border-mist bg-white p-6 md:p-7"
            >
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light">
                  <item.icon
                    className="h-5 w-5 text-accent-dark"
                    aria-hidden="true"
                  />
                </span>
                <span
                  className="font-mono text-xs font-semibold text-slate-300"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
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
      </div>
    </section>
  );
}
