import { useEffect, useState } from "react";
import { ArrowUp, Instagram, Linkedin, Sparkles, Twitter, Youtube, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const QUICK = ["Home", "About", "Services", "Portfolio", "Pricing", "Contact"];
const SERVICES = [
  "Digital Marketing",
  "SEO",
  "Branding Design",
  "Video Production",
  "Website Development",
  "UI UX Design",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 pb-10 text-ink-foreground">
      <div aria-hidden className="absolute inset-0 opacity-60">
        <div className="animate-blob absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-primary/30 blur-[130px]" />
        <div
          className="animate-blob absolute right-0 -bottom-24 h-80 w-80 rounded-full bg-secondary/25 blur-[130px]"
          style={{ animationDelay: "-11s" }}
        />
      </div>

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1.1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold">
                Nexora<span className="text-gradient">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-foreground/60">
              A creative growth studio blending brand, performance marketing and product
              engineering for ambitious companies across Europe, the UK and the US.
            </p>
            <div className="mt-6 flex gap-2">
              {[Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  aria-label="Nexora social profile"
                  className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 text-ink-foreground/70 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-[image:var(--gradient-brand)] hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-display text-sm font-bold tracking-widest uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK.map((q) => (
                <li key={q}>
                  <a
                    href={`#${q.toLowerCase()}`}
                    className="inline-block text-ink-foreground/60 transition-all duration-300 hover:translate-x-1 hover:text-accent"
                  >
                    {q}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="font-display text-sm font-bold tracking-widest uppercase">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="inline-block text-ink-foreground/60 transition-all duration-300 hover:translate-x-1 hover:text-accent"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold tracking-widest uppercase">
              Newsletter
            </h3>
            <p className="mt-5 text-sm text-ink-foreground/60">
              Monthly growth teardowns and creative breakdowns. No fluff.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="glass-dark mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full p-1.5"
            >
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="you@company.com"
                className="min-w-0 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-ink-foreground/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-brand)] text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="relative mt-14 h-px overflow-hidden">
          <span className="absolute inset-0 bg-white/10" />
          <span className="marquee-track absolute inset-0 h-px w-[200%] bg-[linear-gradient(90deg,transparent,var(--accent),transparent)] opacity-70" />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-ink-foreground/50 sm:flex-row sm:pr-16">
          <p>© {new Date().getFullYear()} Nexora Digital Agency. All rights reserved.</p>
          <p className="flex gap-6">
            <a href="#home" className="transition-colors hover:text-accent">
              Privacy Policy
            </a>
            <a href="#home" className="transition-colors hover:text-accent">
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed right-5 bottom-5 z-50 grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-lift)] transition-all duration-500",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
