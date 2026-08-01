import { ArrowUpRight, Linkedin, Twitter } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const TEAM = [
  { name: "Sofia Marín", role: "Founder & Strategy Director", initials: "SM" },
  { name: "Daniel Okoye", role: "Creative Director", initials: "DO" },
  { name: "Petra Novak", role: "Head of Performance", initials: "PN" },
  { name: "Liam Chen", role: "Engineering Lead", initials: "LC" },
];

const POSTS = [
  {
    tag: "Performance",
    date: "Jul 2026",
    title: "Creative testing frameworks that actually lower CAC",
    read: "6 min read",
  },
  {
    tag: "Branding",
    date: "Jun 2026",
    title: "Why category design beats feature marketing in 2026",
    read: "8 min read",
  },
  {
    tag: "Technology",
    date: "May 2026",
    title: "Core Web Vitals as a growth lever, not a checklist",
    read: "5 min read",
  },
];

export function TeamAndInsights() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="The People"
          title={
            <>
              Senior minds behind every <span className="text-gradient">engagement</span>
            </>
          }
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 90}>
              <article className="glass gradient-ring lift group h-full overflow-hidden rounded-[2rem] p-6 text-center">
                <span className="mx-auto grid h-24 w-24 place-items-center rounded-[1.75rem] bg-[image:var(--gradient-brand)] font-display text-2xl font-bold text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                  {m.initials}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                <div className="mt-4 flex justify-center gap-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Twitter className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow="Latest Insights"
            title={
              <>
                Ideas from the <span className="text-gradient">studio floor</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {POSTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <article className="glass gradient-ring lift group flex h-full flex-col rounded-[2rem] p-7">
                  <div className="flex items-center gap-3 text-xs font-semibold tracking-wide uppercase">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                      {p.tag}
                    </span>
                    <span className="text-muted-foreground">{p.date}</span>
                  </div>
                  <h3 className="mt-5 flex-1 font-display text-xl leading-snug font-bold">
                    {p.title}
                  </h3>
                  <div className="mt-6 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{p.read}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                      Read
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
