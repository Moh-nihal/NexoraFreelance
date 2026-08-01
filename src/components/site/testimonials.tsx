import { useEffect, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";
import c1 from "@/assets/client-1.jpg";
import c2 from "@/assets/client-2.jpg";
import c3 from "@/assets/client-3.jpg";
import c4 from "@/assets/client-4.jpg";

const ITEMS = [
  {
    img: c1,
    name: "Elena Vasquez",
    role: "CMO",
    company: "Lumora Health",
    rating: 5,
    quote:
      "Nexora rebuilt our brand and paid engine in one quarter. Qualified demos tripled and our cost per acquisition dropped by 41% — with creative we're genuinely proud of.",
  },
  {
    img: c2,
    name: "Marcus Lindqvist",
    role: "Founder",
    company: "NorthPeak",
    rating: 5,
    quote:
      "The most senior team we've worked with. Strategy, design and engineering sat in the same room, so nothing got lost between decks and delivery.",
  },
  {
    img: c3,
    name: "Amara Okafor",
    role: "Marketing Director",
    company: "Cartly",
    rating: 5,
    quote:
      "Our social presence went from an afterthought to our best acquisition channel. Six months in, organic revenue is up 212% year on year.",
  },
  {
    img: c4,
    name: "Kenji Tanaka",
    role: "CEO",
    company: "Feynt",
    rating: 5,
    quote:
      "They shipped a website that finally matches our product ambition. Conversion on the free trial rose 68% within the first month after launch.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % ITEMS.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const item = ITEMS[i]!;

  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden className="bg-mesh absolute inset-0 -z-10 opacity-70" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Client Stories"
          title={
            <>
              Loved by the teams we <span className="text-gradient">grow with</span>
            </>
          }
        />

        <Reveal className="mt-14">
          <div className="glass relative mx-auto max-w-4xl rounded-[2.5rem] p-8 sm:p-12">
            <Quote className="animate-float absolute -top-6 left-8 h-14 w-14 text-primary/25" />
            <div key={i} className="animate-in fade-in slide-in-from-bottom-3 duration-700">
              <div className="flex gap-1 text-highlight">
                {Array.from({ length: item.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 font-display text-xl leading-snug font-semibold text-balance sm:text-2xl">
                “{item.quote}”
              </blockquote>
              <div className="mt-8 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                <img
                  src={item.img}
                  alt={`${item.name}, ${item.role} at ${item.company}`}
                  width={512}
                  height={512}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-2 ring-primary/25"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{item.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {item.role}, {item.company}
                  </p>
                </div>
                <span className="hidden font-display text-lg font-bold text-foreground/25 sm:block">
                  {item.company}
                </span>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between">
              <div className="flex gap-2">
                {ITEMS.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    aria-label={`Show testimonial from ${t.name}`}
                    onClick={() => setI(idx)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      idx === i
                        ? "w-8 bg-[image:var(--gradient-brand)]"
                        : "w-2 bg-foreground/15 hover:bg-foreground/30",
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setI((v) => (v - 1 + ITEMS.length) % ITEMS.length)}
                  className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-card/70 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setI((v) => (v + 1) % ITEMS.length)}
                  className="grid h-11 w-11 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
