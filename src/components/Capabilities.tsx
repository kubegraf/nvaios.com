interface Cap { kicker: string; title: string; body: string; bullets: string[] }

const CAPS: Cap[] = [
  { kicker: "01 · Copilots", title: "Embed AI where work happens", body: "Drop-in copilots for engineering, ops, finance, support. Powered by your stack. Governed by your rules.", bullets: ["Slack, Notion, Linear, GitHub", "Tool-use with audit trails", "Per-user RBAC + retention"] },
  { kicker: "02 · Decisions", title: "Confidence-scored answers, with citations", body: "Combine rules with models. Score every answer, cite every source, escalate when uncertain.", bullets: ["Confidence intervals", "Citations on every output", "Human-in-the-loop"] },
  { kicker: "03 · Workflows", title: "Durable, observable, replayable", body: "Run multi-step flows for refunds, onboarding, approvals — replay any run, fix forward, ship daily.", bullets: ["Versioning & rollbacks", "Observability built-in", "Time-travel replays"] },
  { kicker: "04 · Knowledge", title: "Your data, your model", body: "Bring your warehouse, docs, conversations. Index without copy. Fine-tune your own weights.", bullets: ["Read-only connectors", "Region-locked indexing", "BYO open + closed models"] },
];

export default function Capabilities() {
  return (
    <section className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-2">// platform</span>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Four capabilities. <span className="text-ink-muted">One operating layer.</span>
          </h2>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          {CAPS.map((c, i) => (
            <article key={c.kicker} className="fu rounded-xl border border-rule bg-bg-2/60 p-7 transition-all hover:border-rule-stronger" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-2">{c.kicker}</span>
                <span className="rounded-sm bg-bg-3 px-2 py-0.5 font-mono text-[10px] text-ink-dim">stable</span>
              </div>
              <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.01em]">{c.title}</h3>
              <p className="mt-2.5 max-w-prose text-[14.5px] leading-relaxed text-ink-muted">{c.body}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-1.5 rounded-md border border-rule bg-bg-3/60 px-3 py-2 text-[12px] text-ink-muted">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-none rounded-full bg-indigo-2" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
