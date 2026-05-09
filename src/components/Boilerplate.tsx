const COLS = [
  { t: "Platform", l: ["Copilots", "Decisions", "Workflows", "Knowledge", "Connectors"] },
  { t: "Build", l: ["TypeScript SDK", "Visual editor", "API reference", "Examples", "Changelog"] },
  { t: "Operate", l: ["Observability", "Audit & compliance", "Security", "Reliability", "Status"] },
  { t: "Company", l: ["About", "Customers", "Press", "Careers", "Blog"] },
  { t: "Legal", l: ["Privacy", "Terms", "DPA", "Subprocessors", "Trust center"] },
];

export default function Boilerplate() {
  return (
    <footer className="bg-bg">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-md bg-bg-3 ring-1 ring-rule-strong">
                <svg width="16" height="16" viewBox="0 0 64 64" fill="none">
                  <path d="M14 48V16h6l24 24V16h6v32h-6L20 24v24z" fill="url(#gf)" />
                  <defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a5b4fc" /><stop offset="100%" stopColor="#6366f1" /></linearGradient></defs>
                </svg>
              </span>
              <span className="text-[18px] font-semibold tracking-tight">Nvaios</span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-muted">
              The AI operating platform — copilots, decisions, workflows, and knowledge for every team.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a aria-label="X" href="#" className="grid h-8 w-8 place-items-center rounded-md border border-rule bg-bg-2 text-ink-muted hover:text-ink"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2 13 9l5 7h-3l-3.5-5L7 16H4l5-7-5-7h3l3.5 5L15 2h3z" /></svg></a>
              <a aria-label="GitHub" href="#" className="grid h-8 w-8 place-items-center rounded-md border border-rule bg-bg-2 text-ink-muted hover:text-ink"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.7 2.7 1.2 3.4.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.2 1.2.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4c2.2-1.5 3.2-1.2 3.2-1.2.6 1.7.2 2.9.1 3.2.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.6 18.4.5 12 .5z" /></svg></a>
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.t}>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{c.t}</div>
              <ul className="mt-3 space-y-2">
                {c.l.map((x) => <li key={x}><a href="#" className="text-[13px] text-ink-muted hover:text-ink">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-rule pt-8 text-[12px] text-ink-dim sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Nvaios — operating layer for AI.</p>
          <p className="font-mono">SOC 2 · ISO 27001 · GDPR · uptime 99.99% · v1.0</p>
        </div>
      </div>
    </footer>
  );
}
