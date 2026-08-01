import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";

const PLANS = [
  {
    name: "Starter",
    tag: "Perfect for startups",
    price: "1,490",
    features: [
      "Social media management (2 channels)",
      "8 creative assets / month",
      "Basic SEO setup",
      "Monthly performance report",
      "Email support",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    tag: "Most Popular",
    price: "3,900",
    popular: true,
    features: [
      "Everything in Starter",
      "Meta + Google Ads management",
      "20 creative assets / month",
      "Landing page design & build",
      "Bi-weekly strategy calls",
      "Dedicated growth lead",
    ],
    cta: "Scale with Growth",
  },
  {
    name: "Premium",
    tag: "Enterprise Solution",
    price: "8,500",
    features: [
      "Everything in Growth",
      "Full brand & identity system",
      "Video + motion production",
      "Web / app development squad",
      "Custom analytics & attribution",
      "Priority Slack channel",
    ],
    cta: "Talk to Sales",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="animate-blob absolute -left-32 bottom-10 h-[26rem] w-[26rem] rounded-full bg-primary/15 blur-[140px]"
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Transparent retainers, <span className="text-gradient">senior teams</span>
            </>
          }
          subtitle="No hidden fees, no long lock-ins. Every plan includes strategy, creative and reporting."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 110} className="h-full">
              <article
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] p-8 transition-all duration-500",
                  p.popular
                    ? "gradient-ring-on bg-ink text-ink-foreground shadow-[var(--shadow-lift)] lg:-translate-y-4 lg:scale-[1.03]"
                    : "glass gradient-ring lift",
                )}
              >
                {p.popular && (
                  <>
                    <span
                      aria-hidden
                      className="animate-blob absolute -top-24 -right-16 h-64 w-64 rounded-full bg-primary/40 blur-[90px]"
                    />
                    <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-[image:var(--gradient-warm)] px-3.5 py-1.5 text-xs font-bold tracking-wide text-primary-foreground uppercase">
                      <Sparkles className="h-3.5 w-3.5" /> Most Popular
                    </span>
                  </>
                )}
                <div className="relative mt-4">
                  <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      p.popular ? "text-ink-foreground/60" : "text-muted-foreground",
                    )}
                  >
                    {p.tag}
                  </p>
                  <p className="mt-6 flex items-end gap-1">
                    <span className="font-display text-5xl font-bold">${p.price}</span>
                    <span
                      className={cn(
                        "pb-2 text-sm",
                        p.popular ? "text-ink-foreground/60" : "text-muted-foreground",
                      )}
                    >
                      /month
                    </span>
                  </p>
                </div>

                <ul className="relative mt-8 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          p.popular
                            ? "bg-accent/20 text-accent"
                            : "bg-primary/10 text-primary",
                        )}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className={p.popular ? "text-ink-foreground/85" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "relative mt-9 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
                    p.popular
                      ? "bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-lift)]"
                      : "border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary",
                  )}
                >
                  {p.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
