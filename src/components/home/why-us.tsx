import { SectionHeading } from "@/components/site/section-heading";
import { whyUs } from "@/content/home";

export function WhyUs() {
  return (
    <section aria-labelledby="why-us-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="why-us-heading"
          eyebrow={whyUs.eyebrow}
          title={whyUs.title}
          subtitle={whyUs.subtitle}
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {whyUs.items.map((item) => (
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
      </div>
    </section>
  );
}
