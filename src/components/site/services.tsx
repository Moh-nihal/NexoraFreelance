import {
  Megaphone,
  Share2,
  Facebook,
  BadgeDollarSign,
  Search,
  Palette,
  PenTool,
  Clapperboard,
  Film,
  Code2,
  Smartphone,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";

const SERVICES = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    body: "Full-funnel growth programs built on data, testing and creative velocity.",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    body: "Always-on content, community and channel strategy that compounds.",
  },
  {
    icon: Facebook,
    title: "Meta Ads",
    body: "Creative-led paid social that scales profitably across Facebook & Instagram.",
  },
  {
    icon: BadgeDollarSign,
    title: "Google Ads",
    body: "Search, Shopping and PMax campaigns engineered for qualified pipeline.",
  },
  {
    icon: Search,
    title: "SEO",
    body: "Technical, content and authority work that wins durable organic share.",
  },
  {
    icon: Palette,
    title: "Branding Design",
    body: "Positioning, identity systems and guidelines with real market edge.",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    body: "Campaign and social design crafted to stop the scroll every time.",
  },
  {
    icon: Clapperboard,
    title: "Video Production",
    body: "Concept to final cut — commercials, brand films and UGC at scale.",
  },
  {
    icon: Film,
    title: "Motion Graphics",
    body: "Animated explainers and kinetic type that make complex ideas land.",
  },
  {
    icon: Code2,
    title: "Website Development",
    body: "Fast, accessible, conversion-obsessed sites on modern stacks.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    body: "Cross-platform apps shipped with product thinking and clean code.",
  },
  {
    icon: Layers,
    title: "UI UX Design",
    body: "Research-driven interfaces that feel effortless and convert better.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-mesh absolute inset-0 -z-10 opacity-60" />
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Services that cover the entire <span className="text-gradient">growth stack</span>
            </>
          }
          subtitle="One accountable team across brand, performance and product — no handoffs, no finger-pointing."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 90}>
              <article className="glass gradient-ring lift group relative h-full overflow-hidden rounded-[2rem] p-7">
                <span
                  aria-hidden
                  className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[image:var(--gradient-brand)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-6 font-display text-xl font-bold">{s.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
                <a
                  href="#contact"
                  className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
