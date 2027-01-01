export function PageHero({
  eyebrow,
  title,
  intro,
  badge,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  badge?: React.ReactNode;
}) {
  return (
    <section className="border-b border-mist bg-mist/40">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {badge && <div className="mb-4 flex justify-center">{badge}</div>}
          {eyebrow && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-navy md:text-5xl md:leading-tight">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 text-base leading-relaxed md:text-lg">{intro}</p>
          )}
        </div>
      </div>
    </section>
  );
}
