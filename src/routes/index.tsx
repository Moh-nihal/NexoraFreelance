import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { BrandMarquee } from "@/components/site/marquee";
import { About } from "@/components/site/about";
import { Services } from "@/components/site/services";
import { WhyUs } from "@/components/site/why-us";
import { Process } from "@/components/site/process";
import { Portfolio } from "@/components/site/portfolio";
import { Testimonials } from "@/components/site/testimonials";
import { Pricing } from "@/components/site/pricing";
import { TeamAndInsights } from "@/components/site/team-insights";
import { Faq } from "@/components/site/faq";
import { CtaAndContact } from "@/components/site/contact";
import { BackToTop, Footer } from "@/components/site/footer";
import { cn } from "@/lib/utils";

const TITLE = "Nexora Digital Agency | Creative Growth & Marketing Studio";
const DESCRIPTION =
  "Nexora is a premium digital marketing agency helping startups, healthcare, e-commerce and enterprises grow through branding, performance marketing and technology.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-ink transition-all duration-700",
        done ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin-slow rounded-2xl bg-[image:var(--gradient-brand)]" />
        <p className="mt-6 font-display text-sm tracking-[0.4em] text-ink-foreground/70 uppercase">
          Nexora
        </p>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="relative animate-in fade-in duration-700">
      <Loader />
      <Navbar />
      <main>
        <h1 className="sr-only">
          Nexora Digital Agency — creative marketing, branding and technology studio
        </h1>
        <Hero />
        <BrandMarquee />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Portfolio />
        <Testimonials />
        <Pricing />
        <TeamAndInsights />
        <Faq />
        <CtaAndContact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
