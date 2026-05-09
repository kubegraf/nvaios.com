const STATS = [
  { v: "99.99%", k: "uptime · last 12 months" },
  { v: "38ms", k: "p50 inference · global" },
  { v: "240ms", k: "p99 inference · global" },
  { v: "SOC 2", k: "Type II · ISO 27001" },
];

const PROOFS = [
  { t: "Region-locked storage", b: "EU, US, Singapore, JP. Never copies to us. BYO key with KMS rotation." },
  { t: "Self-host or cloud", b: "Same surface across cloud, VPC, on-prem, and air-gapped. Helm chart, k8s-native." },
  { t: "BYO model", b: "Open weights or closed. Fine-tune yours. We never train on your data." },
  { t: "Audit & compliance", b: "Every action logged. Replayable. SOC 2, HIPAA, FedRAMP-ready." },
];

export default function Reliability() {
  return (
    <section className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-2">// reliability</span>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
              Boring infrastructure. <span className="text-ink-muted">By design.</span>
            </h2>
            <p className="mt-5 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
              Nvaios is built like the platforms you already trust — Stripe-grade observability, Linear-grade UX, AWS-grade reliability. Boring on purpose.
            </p>
            <div className="mt-9 grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <div key={s.k} className="rounded-lg border border-rule bg-bg-2/60 p-4">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{s.k}</div>
                  <div className="mt-1.5 text-[24px] font-semibold tracking-tight">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <ul className="space-y-3">
            {PROOFS.map((p) => (
              <li key={p.t} className="flex gap-4 rounded-xl border border-rule bg-bg-2/60 p-5">
                <span aria-hidden="true" className="mt-0.5 grid h-9 w-9 flex-none place-items-center rounded-md bg-bg-3 ring-1 ring-rule-strong">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" strokeWidth="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>
                </span>
                <div>
                  <div className="text-[15px] font-semibold tracking-tight">{p.t}</div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-ink-muted">{p.b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
