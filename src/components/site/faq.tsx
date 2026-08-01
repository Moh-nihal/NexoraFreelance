import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";

const FAQS = [
  {
    q: "How quickly can we get started?",
    a: "Discovery usually kicks off within 5 business days of signing. Most clients see the first creative and campaign structures live inside three weeks.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes. Our Starter retainer is designed for pre-Series A teams that need senior thinking without an in-house marketing department.",
  },
  {
    q: "How do you report on results?",
    a: "You get a live dashboard covering spend, pipeline and revenue attribution, plus a written monthly review with the decisions we're making next.",
  },
  {
    q: "Can you take over an existing brand or ad account?",
    a: "Absolutely. We run a full audit first, keep what performs, and rebuild the rest with a clear migration plan so nothing goes dark.",
  },
  {
    q: "Are contracts long term?",
    a: "Retainers run month to month after an initial 90-day engagement — enough time to prove impact, no multi-year lock-in.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={
              <>
                Questions, <span className="text-gradient">answered</span>
              </>
            }
            subtitle="Still unsure about something? Book a free 30-minute consultation and ask us directly."
          />

          <div className="space-y-4">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 70}>
                  <div
                    className={cn(
                      "glass overflow-hidden rounded-3xl transition-shadow duration-500",
                      isOpen && "shadow-[var(--shadow-lift)]",
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-6 text-left"
                    >
                      <span className="font-display text-base font-semibold sm:text-lg">
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500",
                          isOpen
                            ? "rotate-45 bg-[image:var(--gradient-brand)] text-primary-foreground"
                            : "bg-primary/10 text-primary",
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-500 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
