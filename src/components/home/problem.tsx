import { SectionHeading } from "@/components/site/section-heading";
import { problem } from "@/content/home";

export function Problem() {
  return (
    <section aria-labelledby="problem-heading" className="bg-mist/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="problem-heading"
          eyebrow={problem.eyebrow}
          title={problem.title}
          subtitle={problem.subtitle}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problem.cards.map((card) => (
            <li
              key={card.title}
              className="rounded-xl border border-mist bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light">
                <card.icon
                  className="h-5 w-5 text-accent-dark"
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {card.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
