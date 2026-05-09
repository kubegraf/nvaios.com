interface Node { id: string; label: string; sub: string; x: number; y: number; tone: "trigger" | "ai" | "rule" | "action" | "out" }

const NODES: Node[] = [
  { id: "trigger", label: "Stripe · dispute.created", sub: "trigger", x: 8,  y: 50, tone: "trigger" },
  { id: "classify", label: "classify-dispute", sub: "model: core-7b", x: 28, y: 28, tone: "ai" },
  { id: "ctx",      label: "fetch context", sub: "Salesforce · Zendesk", x: 28, y: 72, tone: "rule" },
  { id: "decide",   label: "approval rule", sub: "amount > $500 ? human", x: 50, y: 50, tone: "rule" },
  { id: "draft",    label: "draft response", sub: "model: nvaios-pro", x: 72, y: 28, tone: "ai" },
  { id: "refund",   label: "stripe.refund", sub: "action", x: 72, y: 72, tone: "action" },
  { id: "notify",   label: "notify · slack", sub: "#disputes",  x: 92, y: 50, tone: "out" },
];

const EDGES: [string, string][] = [
  ["trigger", "classify"],
  ["trigger", "ctx"],
  ["classify", "decide"],
  ["ctx", "decide"],
  ["decide", "draft"],
  ["decide", "refund"],
  ["draft", "notify"],
  ["refund", "notify"],
];

const TONE: Record<Node["tone"], { fill: string; ring: string; ink: string }> = {
  trigger: { fill: "rgba(94,234,212,0.12)", ring: "rgba(94,234,212,0.45)", ink: "#5eead4" },
  ai:      { fill: "rgba(167,139,250,0.14)", ring: "rgba(167,139,250,0.55)", ink: "#a78bfa" },
  rule:    { fill: "rgba(99,102,241,0.14)", ring: "rgba(99,102,241,0.55)", ink: "#a5b4fc" },
  action:  { fill: "rgba(248,113,113,0.10)", ring: "rgba(248,113,113,0.45)", ink: "#fda4af" },
  out:     { fill: "rgba(255,255,255,0.06)", ring: "rgba(255,255,255,0.18)", ink: "#f4f5f8" },
};

const W = 100, H = 100;
const NODE_W = 18, NODE_H = 9;

export default function WorkflowGraph() {
  return (
    <div className="relative aspect-[16/9] w-full">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        {/* edges */}
        {EDGES.map(([a, b], i) => {
          const na = NODES.find((n) => n.id === a)!;
          const nb = NODES.find((n) => n.id === b)!;
          return (
            <g key={i}>
              <path
                d={curvePath(na.x + NODE_W / 2, na.y, nb.x - NODE_W / 2, nb.y)}
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="0.18"
                fill="none"
              />
              <path
                d={curvePath(na.x + NODE_W / 2, na.y, nb.x - NODE_W / 2, nb.y)}
                stroke="url(#edge-grad)"
                strokeWidth="0.22"
                strokeDasharray="2 1.5"
                fill="none"
                className="flow-dash"
              />
            </g>
          );
        })}

        <defs>
          <linearGradient id="edge-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
        </defs>

        {/* nodes */}
        {NODES.map((n, i) => {
          const t = TONE[n.tone];
          return (
            <g key={n.id} className="node-pulse" style={{ animationDelay: `${i * 200}ms` }}>
              <rect
                x={n.x - NODE_W / 2}
                y={n.y - NODE_H / 2}
                width={NODE_W}
                height={NODE_H}
                rx="1.4"
                fill={t.fill}
                stroke={t.ring}
                strokeWidth="0.18"
              />
              <text x={n.x} y={n.y - 1.2} textAnchor="middle" fill="#f4f5f8" fontFamily="Inter, sans-serif" fontSize="2.1" fontWeight="600">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 1.6} textAnchor="middle" fill={t.ink} fontFamily="JetBrains Mono, monospace" fontSize="1.4" letterSpacing="0.2">
                {n.sub}
              </text>
            </g>
          );
        })}

        {/* trace dot moving along edges */}
        <circle r="0.7" fill="#5eead4">
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" path={tracePath()} />
        </circle>
      </svg>

      {/* corner stats */}
      <div className="pointer-events-none absolute right-3 top-3 space-y-1.5 font-mono text-[10px] text-ink-dim">
        <div className="rounded border border-rule bg-bg-3/80 px-2 py-1">
          <span className="text-aqua">●</span> 184,712 runs · 24h
        </div>
        <div className="rounded border border-rule bg-bg-3/80 px-2 py-1">
          <span className="text-violet">◇</span> p50 38ms · p99 240ms
        </div>
      </div>

      {/* bottom legend */}
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex flex-wrap gap-3 font-mono text-[10px] text-ink-dim">
        {[
          ["trigger", "trigger"],
          ["AI", "ai"],
          ["rule", "rule"],
          ["action", "action"],
          ["output", "out"],
        ].map(([label, tone]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ background: TONE[tone as Node["tone"]].ink }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function curvePath(x1: number, y1: number, x2: number, y2: number) {
  const cx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
}

function tracePath() {
  // a meandering path through the graph
  return "M 17 50 C 24 38, 24 30, 28 28 C 38 28, 44 38, 50 50 C 56 62, 65 70, 72 72 C 80 72, 86 62, 92 50";
}
