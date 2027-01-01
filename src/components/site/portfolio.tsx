import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

const CATEGORIES = ["All", "Brand Identity", "Social Media", "Website Design", "Video Campaigns"];

const PROJECTS = [
  {
    img: work1,
    title: "Lumora Identity System",
    cat: "Brand Identity",
    span: "lg:row-span-2",
    w: 1024,
    h: 1024,
  },
  { img: work2, title: "Feynt SaaS Platform", cat: "Website Design", span: "", w: 1024, h: 1280 },
  { img: work3, title: "Cartly Social Engine", cat: "Social Media", span: "", w: 1024, h: 900 },
  {
    img: work4,
    title: "NorthPeak Brand Film",
    cat: "Video Campaigns",
    span: "lg:row-span-2",
    w: 1024,
    h: 1024,
  },
  { img: work5, title: "Orbita Commerce App", cat: "Website Design", span: "", w: 1024, h: 1024 },
  { img: work6, title: "MediCore Launch", cat: "Brand Identity", span: "", w: 1024, h: 1280 },
];

export function Portfolio() {
  const [active, setActive] = useState("All");
  const visible = PROJECTS.filter((p) => active === "All" || p.cat === active);

  return (
    <section id="portfolio" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="animate-blob absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-highlight/12 blur-[140px]"
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Work that moves <span className="text-gradient">markets</span>
            </>
          }
          subtitle="A snapshot of recent brand, product and campaign engagements."
        />

        <Reveal className="mt-10">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:justify-center sm:px-0">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300",
                  active === c
                    ? "border-transparent bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-lift)]"
                    : "border-border bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid auto-rows-[16rem] gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 90}
              as="article"
              className={cn("group relative overflow-hidden rounded-[2rem]", p.span)}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] shadow-[var(--shadow-card)]">
                <img
                  src={p.img}
                  alt={`${p.title} — ${p.cat} project`}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className="h-full w-full object-cover blur-[2px] transition-all duration-[900ms] ease-out group-hover:scale-110 group-hover:blur-0"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,color-mix(in_oklab,var(--ink)_88%,transparent))] opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[image:var(--gradient-brand)] opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-40"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
                  <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                    {p.cat}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
                  <span className="mt-3 inline-flex translate-y-2 items-center gap-1.5 text-sm font-semibold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View Project <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
