import { Compass, Eye, HeartHandshake, Target } from "lucide-react";
import aboutVisual from "@/assets/about-visual.jpg";
import { Reveal, SectionHeading } from "./primitives";

const PILLARS = [
  {
    icon: Target,
    title: "Our Mission",
    body: "Turn ambitious brands into category leaders with strategy, craft and measurable performance.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "A world where every growing business has access to award-level creative and technology.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    body: "Radical transparency, obsessive craft, and partnership over transactions — always.",
  },
];

const TIMELINE = [
  { year: "2018", title: "Founded", body: "Three strategists and one studio desk in Lisbon." },
  { year: "2021", title: "500+ Campaigns", body: "Scaled paid media across 9 industries." },
  { year: "2024", title: "100+ Happy Clients", body: "From seed startups to listed enterprises." },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="animate-blob absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full bg-secondary/15 blur-[130px]"
      />
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="gradient-ring-on relative overflow-hidden rounded-[2.5rem] shadow-[var(--shadow-card)]">
              <img
                src={aboutVisual}
                alt="Creative team collaborating around floating glass panels"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full transition-transform duration-[1.2s] ease-out hover:scale-105"
              />
            </div>
            <div className="glass animate-float absolute -right-2 -bottom-8 max-w-[15rem] rounded-3xl p-5 sm:right-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-primary-foreground">
                  <Compass className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold">7 markets</p>
                  <p className="truncate text-xs text-muted-foreground">EU · UK · US · MENA</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title={
                <>
                  A creative growth studio built for{" "}
                  <span className="text-gradient">modern brands</span>
                </>
              }
              subtitle="Nexora blends brand thinking, performance marketing and product engineering under one roof — so strategy, design and delivery never fall out of sync."
            />

            <div className="mt-10 space-y-4">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={i * 110}>
                  <article className="glass gradient-ring lift group flex gap-4 rounded-3xl p-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-500 group-hover:bg-[image:var(--gradient-brand)] group-hover:text-primary-foreground">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {p.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <ol className="relative mt-20 grid gap-8 sm:grid-cols-3">
          <span
            aria-hidden
            className="absolute top-6 right-0 left-0 hidden h-px bg-[image:var(--gradient-brand)] opacity-30 sm:block"
          />
          {TIMELINE.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 130} className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] font-display text-sm font-bold text-primary-foreground shadow-[var(--shadow-lift)]">
                {t.year}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
