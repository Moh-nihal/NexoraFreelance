const BRANDS = [
  "Vitalix",
  "NorthPeak",
  "Lumora",
  "Cartly",
  "MediCore",
  "Feynt",
  "Orbita",
  "Zenlane",
  "Ardent",
];

export function BrandMarquee() {
  return (
    <section aria-label="Trusted by brands" className="relative py-10">
      <div className="container-x">
        <p className="text-center text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
          Trusted by ambitious teams worldwide
        </p>
      </div>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track gap-14 pr-14">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="font-display text-2xl font-bold whitespace-nowrap text-foreground/25 transition-colors duration-300 hover:text-primary sm:text-3xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
