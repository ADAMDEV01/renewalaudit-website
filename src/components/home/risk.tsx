import { SectionHeading } from "@/components/site/section-heading";
import { risk } from "@/content/home";

export function Risk() {
  return (
    <section aria-labelledby="risk-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="risk-heading"
          eyebrow={risk.eyebrow}
          title={risk.title}
          subtitle={risk.subtitle}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {risk.items.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-mist bg-white p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50">
                <item.icon
                  className="h-5 w-5 text-navy-500"
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
