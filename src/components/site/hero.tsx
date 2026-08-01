import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, TrendingUp, Star } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.png";
import { Counter, Magnetic } from "./primitives";

const WORDS = ["Digital Solutions", "Creative Strategy", "Performance Ads", "Brand Design"];
/** Widest phrase — used as an invisible sizer so the typewriter never changes layout height. */
const LONGEST_WORD = "Creative Strategy";

const STATS = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 45, suffix: "+", label: "Brands Served" },
  { value: 10, suffix: "+", label: "Years Experience" },
];

function useTypewriter() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = WORDS[index % WORDS.length] ?? "";
    const done = !deleting && text === full;
    const cleared = deleting && text === "";
    const delay = done ? 1900 : cleared ? 200 : deleting ? 34 : 78;

    const t = setTimeout(() => {
      if (done) return setDeleting(true);
      if (cleared) {
        setDeleting(false);
        setIndex((i) => i + 1);
        return;
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return text;
}

export function Hero() {
  const typed = useTypewriter();
  const sceneRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      if (sceneRef.current) {
        sceneRef.current.style.transform = `translate3d(${x * -26}px, ${y * -20}px, 0) rotateX(${y * -5}deg) rotateY(${x * 7}deg)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
      }
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="home" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* mesh + blobs */}
      <div aria-hidden className="bg-mesh absolute inset-0 -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-blob absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-primary/25 blur-[130px]" />
        <div
          className="animate-blob absolute -top-20 right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-accent/25 blur-[130px]"
          style={{ animationDelay: "-8s" }}
        />
        <div
          className="animate-blob absolute bottom-[-12rem] left-1/2 h-[28rem] w-[28rem] rounded-full bg-secondary/20 blur-[140px]"
          style={{ animationDelay: "-15s" }}
        />
        {/* particles */}
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="animate-float absolute rounded-full bg-primary/40"
            style={{
              width: `${4 + (i % 3) * 3}px`,
              height: `${4 + (i % 3) * 3}px`,
              left: `${(i * 7.3) % 96}%`,
              top: `${(i * 13.7) % 88}%`,
              animationDelay: `${-i * 0.9}s`,
              animationDuration: `${6 + (i % 5)}s`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>
      {/* mouse-follow glow */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 -z-10 hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_65%)] blur-2xl lg:block"
      />

      <div className="container-x grid items-start gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
        <div>
          <div className="reveal reveal-in inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-xs font-semibold tracking-wide text-muted-foreground backdrop-blur">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-highlight/15 text-highlight">
              <TrendingUp className="h-3 w-3" />
            </span>
            Full-service growth partner since 2018
          </div>

          <h1 className="mt-6 text-[2.6rem] leading-[1.03] font-bold sm:text-6xl lg:text-[4.2rem]">
            <span className="block text-pretty">Grow Your Brand With Powerful</span>
            <span className="relative mt-1 block min-h-[1.15em]">
              <span className="invisible select-none" aria-hidden="true">
                {LONGEST_WORD}
              </span>
              <span className="absolute inset-0 whitespace-nowrap">
                <span className="text-gradient">{typed || "\u00A0"}</span>
                <span className="animate-caret ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.08em] rounded-full bg-highlight align-middle" />
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Helping startups, healthcare, e-commerce, and enterprises accelerate growth
            through creative marketing, branding, and technology.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-brand)] px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-300 hover:scale-[1.04]"
              >
                Get Free Consultation
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-4 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Play className="h-3 w-3 fill-current" />
              </span>
              View Our Work
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="glass lift rounded-3xl p-4 sm:p-5"
                style={{ animation: `float ${7 + i}s ease-in-out ${-i}s infinite` }}
              >
                <dt className="font-display text-2xl font-bold sm:text-3xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Illustration */}
        <div className="relative [perspective:1400px]">
          <div
            ref={sceneRef}
            className="relative transition-transform duration-500 ease-out will-change-transform"
          >
            <div
              aria-hidden
              className="absolute inset-6 rounded-[3rem] bg-[image:var(--gradient-brand)] opacity-25 blur-3xl"
            />
            <img
              src={heroDashboard}
              alt="3D illustration of a marketing analytics dashboard with charts, social posts and app mockups"
              width={1280}
              height={1280}
              fetchPriority="high"
              className="relative w-full drop-shadow-[0_40px_70px_rgba(79,70,229,0.25)]"
            />

            <div className="animate-float glass absolute top-6 -left-2 hidden rounded-2xl px-4 py-3 sm:block">
              <p className="text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                ROAS
              </p>
              <p className="font-display text-xl font-bold text-primary">4.3x</p>
            </div>
            <div
              className="animate-float glass absolute right-0 bottom-16 hidden rounded-2xl px-4 py-3 sm:block"
              style={{ animationDelay: "-3s" }}
            >
              <div className="flex items-center gap-1 text-highlight">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs font-semibold">Rated 4.9 by 45+ brands</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
