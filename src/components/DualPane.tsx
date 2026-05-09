export default function DualPane() {
  return (
    <section className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-2">// build</span>
          <h2 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Code or canvas. <span className="text-ink-muted">Same runtime.</span>
          </h2>
          <p className="mt-4 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
            Engineers ship in TypeScript. Operators draft in the visual graph editor. Both compile to the same Nvaios runtime — versioned, observable, replayable.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          {/* code pane */}
          <div className="glow-border overflow-hidden rounded-xl border border-rule bg-bg-2">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11.5px] text-ink-muted">
                <span>refund-flow.ts</span>
                <span className="text-ink-dim">· main</span>
              </div>
              <span className="font-mono text-[10px] text-ink-dim">npx nvaios deploy</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed">
              <Line c="dim">{`import { flow, ai, rule, on } from "nvaios";`}</Line>
              <Line>{` `}</Line>
              <Line><span className="text-violet">export default</span> <span className="text-aqua">flow</span>{`("refund", {`}</Line>
              <Line indent>{`triggers: [`}<span className="text-aqua">on.stripe</span>{`("dispute.created")],`}</Line>
              <Line indent>{`steps: [`}</Line>
              <Line indent2><span className="text-violet">ai</span>{`("classify-dispute", { model: `}<span className="text-aqua">"core-7b"</span>{` }),`}</Line>
              <Line indent2><span className="text-violet">rule</span>{`((d) => d.amount > `}<span className="text-coral">500</span>{` ? "approval" : "auto"),`}</Line>
              <Line indent2><span className="text-violet">action</span>{`("stripe.refund", { amount: `}<span className="text-aqua">$ctx.amount</span>{` }),`}</Line>
              <Line indent2><span className="text-violet">notify</span>{`("slack:#disputes"),`}</Line>
              <Line indent>{`],`}</Line>
              <Line>{`});`}</Line>
            </pre>
            <div className="flex items-center gap-3 border-t border-rule bg-bg-3 px-4 py-2.5 font-mono text-[11px] text-ink-muted">
              <span className="text-aqua">✓</span>
              <span>deployed in 1.4s · 0 errors · 4 steps</span>
            </div>
          </div>

          {/* canvas pane */}
          <div className="glow-border overflow-hidden rounded-xl border border-rule bg-bg-2">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11.5px] text-ink-muted">
                <span>refund-flow · canvas</span>
                <span className="text-ink-dim">· operators view</span>
              </div>
              <span className="rounded bg-violet/15 px-1.5 py-0.5 font-mono text-[10px] text-violet">read-write</span>
            </div>

            <div className="relative aspect-[4/3] w-full">
              <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full">
                <defs>
                  <pattern id="dot" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="0.6" cy="0.6" r="0.4" fill="rgba(255,255,255,0.06)" />
                  </pattern>
                </defs>
                <rect width="100" height="75" fill="url(#dot)" />

                {/* nodes (operators view) */}
                <Node x={12} y={37} w={20} label="Stripe trigger" sub="dispute.created" tone="aqua" />
                <Node x={42} y={20} w={20} label="Classify · AI" sub="core-7b · 200ms" tone="violet" />
                <Node x={42} y={54} w={20} label="Fetch context" sub="Salesforce" tone="indigo" />
                <Node x={72} y={37} w={20} label="Rule · approval" sub="amount > $500" tone="indigo" />

                <Edge x1={22} y1={37} x2={32} y2={20} />
                <Edge x1={22} y1={37} x2={32} y2={54} />
                <Edge x1={52} y1={20} x2={62} y2={37} />
                <Edge x1={52} y1={54} x2={62} y2={37} />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ children, dim, indent, indent2, c }: { children: React.ReactNode; dim?: boolean; indent?: boolean; indent2?: boolean; c?: "dim" }) {
  void dim;
  return (
    <span className={`block ${c === "dim" ? "text-ink-dim" : "text-ink"}`}>
      {indent2 ? <span className="text-ink-faint">{"    "}</span> : indent ? <span className="text-ink-faint">{"  "}</span> : null}
      {children}
    </span>
  );
}

function Node({ x, y, w, label, sub, tone }: { x: number; y: number; w: number; label: string; sub: string; tone: "aqua" | "violet" | "indigo" }) {
  const fill = tone === "aqua" ? "rgba(94,234,212,0.10)" : tone === "violet" ? "rgba(167,139,250,0.10)" : "rgba(99,102,241,0.10)";
  const ring = tone === "aqua" ? "rgba(94,234,212,0.45)" : tone === "violet" ? "rgba(167,139,250,0.55)" : "rgba(99,102,241,0.55)";
  const ink = tone === "aqua" ? "#5eead4" : tone === "violet" ? "#a78bfa" : "#a5b4fc";
  return (
    <g className="node-pulse">
      <rect x={x - w / 2} y={y - 5} width={w} height={10} rx="1.4" fill={fill} stroke={ring} strokeWidth="0.18" />
      <text x={x} y={y - 1.2} textAnchor="middle" fill="#f4f5f8" fontFamily="Inter, sans-serif" fontSize="2" fontWeight="600">{label}</text>
      <text x={x} y={y + 1.6} textAnchor="middle" fill={ink} fontFamily="JetBrains Mono, monospace" fontSize="1.4">{sub}</text>
    </g>
  );
}

function Edge({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <g>
      <path d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`} stroke="rgba(255,255,255,0.14)" strokeWidth="0.18" fill="none" />
      <path d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`} stroke="#a78bfa" strokeWidth="0.2" strokeDasharray="2 1.5" fill="none" className="flow-dash" />
    </g>
  );
}
