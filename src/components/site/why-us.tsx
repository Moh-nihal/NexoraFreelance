import { Users, BarChart3, Gem, Rocket, MessageCircleHeart, Trophy, Award } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const REASONS = [
  {
    icon: Users,
    title: "Experienced Creative Team",
    body: "Senior strategists, designers and engineers — no junior handoffs.",
  },
  {
    icon: BarChart3,
    title: "Data Driven Marketing",
    body: "Every decision tied to attribution, cohorts and real revenue.",
  },
  {
    icon: Gem,
    title: "Premium Design Quality",
    body: "Award-level craft applied to every pixel, frame and interaction.",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    body: "Weekly sprints and shipping cadence that keeps momentum high.",
  },
  {
    icon: MessageCircleHeart,
    title: "Client Focused",
    body: "Direct Slack access, transparent reporting, zero account theatre.",
  },
  {
    icon: Trophy,
    title: "Results Oriented",
    body: "We optimise for pipeline and profit, not vanity impressions.",
  },
];

const AWARDS = [
  { year: "2025", title: "Awwwards Site of the Day", org: "Awwwards" },
  { year: "2024", title: "Best B2B Campaign", org: "Digital Impact" },
  { year: "2024", title: "Top 10 Growth Studio", org: "Clutch" },
  { year: "2023", title: "Brand Identity Gold", org: "Indigo Design" },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground sm:py-32">
      <div aria-hidden className="absolute inset-0 overflow-hidden opacity-70">
        <div className="animate-blob absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-[140px]" />
        <div
          className="animate-blob absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-[140px]"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          eyebrow="Why Choose Us"
          title={
            <>
              Built to make growth feel <span className="text-gradient">inevitable</span>
            </>
          }
          subtitle="A partner model designed around senior talent, sharp data and relentless craft."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 90}>
              <article className="glass-dark gradient-ring lift group h-full rounded-[2rem] p-7">
                <span className="grid h-13 w-13 place-items-center rounded-2xl bg-white/10 p-3.5 text-accent transition-colors duration-500 group-hover:bg-[image:var(--gradient-brand)] group-hover:text-primary-foreground">
                  <r.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold">{r.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-foreground/65">{r.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Awards */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-white/10 p-6 transition-colors duration-500 hover:border-highlight/50">
                <Award className="h-6 w-6 shrink-0 text-highlight" />
                <div className="min-w-0">
                  <p className="text-xs tracking-widest text-ink-foreground/50 uppercase">
                    {a.year} · {a.org}
                  </p>
                  <p className="mt-1.5 font-semibold">{a.title}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
