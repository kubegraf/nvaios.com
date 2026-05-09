const PLANS = [
  { tier: "Build", price: "$0", line: "Self-host the open core. Forever free.", bullets: ["Workflow + decision engine", "Visual editor", "Up to 100K decisions/mo", "Community Discord"], cta: "View on GitHub" },
  { tier: "Cloud", price: "$199", line: "Hosted runtime. Observable. Managed.", bullets: ["1M decisions/mo", "Hosted infra", "Audit + replay", "Email support"], cta: "Start cloud", featured: true },
  { tier: "Business", price: "$999", line: "For teams scaling beyond a million.", bullets: ["10M decisions/mo", "VPC peering", "SSO + SCIM", "Solution architect"], cta: "Choose Business" },
  { tier: "Enterprise", price: "Custom", line: "Air-gapped, on-prem, custom infra.", bullets: ["Unlimited volume", "On-prem & air-gapped", "Custom SLAs + DPAs", "24/7 support"], cta: "Talk to sales" },
];

export default function Plans() {
  return (
    <section className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-2">// plans</span>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Simple, predictable pricing. <span className="text-ink-muted">No seat-creep.</span>
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <article key={p.tier} className={`relative overflow-hidden rounded-xl border p-6 ${p.featured ? "border-indigo bg-bg-2/60 shadow-[0_0_60px_-20px_rgba(99,102,241,0.5)]" : "border-rule bg-bg-2/60"}`}>
              {p.featured && (<span className="absolute right-5 top-5 rounded-sm bg-indigo/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-2">Most chosen</span>)}
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{p.tier}</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-[36px] font-semibold tracking-[-0.02em]">{p.price}</span>
                <span className="text-[12.5px] text-ink-muted">{p.tier === "Build" || p.tier === "Enterprise" ? "" : "/ month"}</span>
              </div>
              <p className="mt-2 text-[13.5px] text-ink-muted">{p.line}</p>
              <ul className="mt-5 space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-none text-indigo-2"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {b}
                  </li>
                ))}
              </ul>
              <a href="#cta" className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-md py-2.5 text-[13px] font-semibold ${p.featured ? "bg-indigo text-white hover:bg-indigo-2" : "border border-rule-stronger bg-bg-3 hover:bg-bg-4"}`}>
                {p.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
