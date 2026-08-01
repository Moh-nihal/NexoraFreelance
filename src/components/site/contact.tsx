import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Magnetic } from "./primitives";

const SERVICES = [
  "Digital Marketing",
  "Social Media Management",
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Branding Design",
  "Video & Motion",
  "Website Development",
  "Mobile App Development",
  "UI UX Design",
];

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Jane Cooper", required: true },
  { name: "company", label: "Company", type: "text", placeholder: "Acme Inc.", required: false },
  { name: "email", label: "Email", type: "email", placeholder: "jane@acme.com", required: true },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+1 555 010 2030", required: false },
] as const;

export function CtaAndContact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      {/* Big CTA */}
      <section className="relative py-10 sm:py-16">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-7 py-14 text-center text-ink-foreground sm:px-14 sm:py-20">
              <div aria-hidden className="absolute inset-0 opacity-80">
                <div className="animate-blob absolute -top-24 left-10 h-72 w-72 rounded-full bg-primary/50 blur-[110px]" />
                <div
                  className="animate-blob absolute -right-10 -bottom-10 h-72 w-72 rounded-full bg-accent/40 blur-[110px]"
                  style={{ animationDelay: "-10s" }}
                />
              </div>
              <div className="relative">
                <h2 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl">
                  Ready To Grow Your <span className="text-gradient">Business?</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-ink-foreground/70">
                  Book a free 30-minute strategy session. We'll map the fastest path to your
                  next growth milestone — no pitch deck required.
                </p>
                <Magnetic className="mt-9">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-brand)] px-8 py-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-300 hover:scale-[1.04]"
                  >
                    Get Free Consultation <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden className="bg-mesh absolute inset-0 -z-10 opacity-70" />
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Contact"
                title={
                  <>
                    Let's build your <span className="text-gradient">next chapter</span>
                  </>
                }
                subtitle="Tell us where you want to be in 12 months. We'll show you how to get there."
              />

              <ul className="mt-10 space-y-4">
                {[
                  { icon: Phone, label: "Phone", value: "+1 (555) 018 4420" },
                  { icon: Mail, label: "Email", value: "hello@nexoradigital.com" },
                  { icon: MapPin, label: "Office", value: "24 Rua da Prata, Lisbon, PT" },
                ].map((c, i) => (
                  <Reveal key={c.label} delay={i * 90}>
                    <li className="glass gradient-ring lift flex items-center gap-4 rounded-3xl p-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-primary-foreground">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs tracking-widest text-muted-foreground uppercase">
                          {c.label}
                        </p>
                        <p className="truncate font-semibold">{c.value}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>

              {/* Map illustration */}
              <Reveal delay={150}>
                <div className="glass relative mt-6 h-56 overflow-hidden rounded-[2rem]">
                  <svg
                    viewBox="0 0 400 220"
                    className="h-full w-full"
                    role="img"
                    aria-label="Stylised map of the Lisbon studio location"
                  >
                    <defs>
                      <linearGradient id="road" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                    {Array.from({ length: 9 }).map((_, i) => (
                      <line
                        key={`h${i}`}
                        x1="0"
                        y1={i * 26}
                        x2="400"
                        y2={i * 26}
                        stroke="var(--primary)"
                        strokeWidth="1"
                        opacity="0.18"
                      />
                    ))}
                    {Array.from({ length: 14 }).map((_, i) => (
                      <line
                        key={`v${i}`}
                        x1={i * 30}
                        y1="0"
                        x2={i * 30}
                        y2="220"
                        stroke="var(--primary)"
                        strokeWidth="1"
                        opacity="0.18"
                      />
                    ))}
                    <path
                      d="M0 150 C 90 120, 140 190, 240 140 S 360 90, 400 120"
                      fill="none"
                      stroke="var(--secondary)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.65"
                    />
                    <circle cx="205" cy="106" r="26" fill="var(--primary)" opacity="0.16">
                      <animate
                        attributeName="r"
                        values="18;34;18"
                        dur="3.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx="205" cy="106" r="8" fill="var(--highlight)" />
                  </svg>
                </div>
              </Reveal>
            </div>

            <Reveal delay={100} className="h-full">
              <form
                id="contact-form"
                onSubmit={onSubmit}
                className="glass gradient-ring-on h-full rounded-[2.5rem] p-7 sm:p-10"
              >
                <h3 className="font-display text-2xl font-bold">Start Your Project</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We reply to every enquiry within one business day.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {FIELDS.map((f) => (
                    <label key={f.name} className="block">
                      <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                        {f.label}
                      </span>
                      <input
                        name={f.name}
                        type={f.type}
                        required={f.required}
                        placeholder={f.placeholder}
                        className="mt-2 w-full rounded-2xl border border-border bg-card/70 px-4 py-3.5 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground/60 focus:-translate-y-0.5 focus:border-primary/60 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_12%,transparent)]"
                      />
                    </label>
                  ))}

                  <label className="block sm:col-span-2">
                    <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                      Service Required
                    </span>
                    <select
                      name="service"
                      defaultValue=""
                      required
                      className="mt-2 w-full appearance-none rounded-2xl border border-border bg-card/70 px-4 py-3.5 text-sm outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-primary/60 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_12%,transparent)]"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                      Message
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your goals, timeline and budget range."
                      className="mt-2 w-full resize-none rounded-2xl border border-border bg-card/70 px-4 py-3.5 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground/60 focus:-translate-y-0.5 focus:border-primary/60 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_12%,transparent)]"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className={cn(
                    "group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-lift)] transition-all duration-500 hover:-translate-y-0.5",
                    sent
                      ? "bg-[image:linear-gradient(120deg,var(--accent),var(--primary))]"
                      : "bg-[image:var(--gradient-brand)]",
                  )}
                >
                  {sent ? (
                    <>
                      <span className="grid h-5 w-5 animate-in place-items-center rounded-full bg-white/20 zoom-in duration-500">
                        <Check className="h-3 w-3" />
                      </span>
                      Thanks — we'll be in touch shortly
                    </>
                  ) : (
                    <>
                      Start Your Project
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
