import { Reveal, SectionHeading } from "./primitives";

const STEPS = [
  {
    no: "01",
    title: "Discovery",
    body: "Audits, interviews and data deep-dives to find the real constraint on growth.",
  },
  {
    no: "02",
    title: "Strategy",
    body: "Positioning, channel mix and a 90-day roadmap with measurable targets.",
  },
  {
    no: "03",
    title: "Design",
    body: "Brand systems, creative concepts and interfaces built to convert.",
  },
  {
    no: "04",
    title: "Launch",
    body: "Ship, measure, iterate weekly — compounding results, not one-off wins.",
  },
];

export function Process() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              Four steps from idea to <span className="text-gradient">measurable impact</span>
            </>
          }
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 110}>
              <article className="glass gradient-ring lift group relative h-full overflow-hidden rounded-[2rem] p-7">
                <span className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1.5px_color-mix(in_oklab,var(--primary)_45%,transparent)] transition-all duration-500 group-hover:[-webkit-text-stroke:1.5px_color-mix(in_oklab,var(--highlight)_70%,transparent)]">
                  {s.no}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-7 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-[image:var(--gradient-brand)] transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
