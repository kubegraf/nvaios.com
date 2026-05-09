const LOGOS = ["MERIDIAN", "LATERAL", "OBSCURA", "AXION", "NORTHWING", "PARALLAX", "CASCADIA", "VEGA", "AQUILA", "POLARIS"];

export default function LogoMarquee() {
  return (
    <section className="border-b border-rule bg-bg-2/40 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-ink-dim">
          Trusted by teams from seed to series E
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-[14px] font-medium tracking-[0.16em] text-ink-muted">
          {LOGOS.map((l) => (
            <span key={l} className="opacity-70 transition-opacity hover:opacity-100">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
