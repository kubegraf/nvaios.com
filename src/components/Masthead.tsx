import WorkflowGraph from "./WorkflowGraph";

export default function Masthead() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-rule pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 fine-grid">
        <div className="aurora absolute -top-32 left-1/3 h-[640px] w-[640px] rounded-full bg-indigo/15 blur-[160px]" />
        <div className="aurora absolute -bottom-32 right-1/4 h-[560px] w-[560px] rounded-full bg-violet/15 blur-[160px]" style={{ animationDelay: "-4s" }} />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <a href="#" className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-bg-3/60 px-3.5 py-1 text-[12px] backdrop-blur-md transition-colors hover:border-indigo/50">
            <span className="rounded-sm bg-indigo/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-2">NEW</span>
            <span className="text-ink-muted">Nvaios 1.0 — read the announcement</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <h1 className="mt-7 text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] text-balance sm:text-[64px] lg:text-[78px]">
            The AI operating
            <br />
            platform for{" "}
            <span className="bg-gradient-to-r from-indigo-2 via-violet to-aqua bg-clip-text text-transparent">
              every team.
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-[16.5px] leading-relaxed text-ink-muted">
            Nvaios is the operating layer for AI work — copilots, decisions, workflows and knowledge — wired into your stack, governed by your rules, observable end-to-end.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-indigo px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:bg-indigo-2">
              Start building
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-md border border-rule-stronger bg-bg-3 px-5 py-2.5 text-[14px] font-medium hover:bg-bg-4">
              Read the docs
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-7 gap-y-3 text-[12.5px] text-ink-dim sm:flex sm:flex-wrap sm:items-center sm:justify-center">
            {["SOC 2 Type II", "Self-host or cloud", "Bring your own model", "200+ integrations"].map((t) => (
              <span key={t} className="inline-flex items-center justify-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-indigo-2" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="glow-border rounded-2xl border border-rule-strong bg-bg-2/80 p-3 backdrop-blur-md shadow-[0_30px_120px_-30px_rgba(99,102,241,0.4)]">
            <div className="overflow-hidden rounded-xl border border-rule bg-bg">
              <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-aqua/70" />
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">flow · refund-flow · v3</span>
                <span className="rounded bg-aqua/15 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-aqua">RUNNING</span>
              </div>
              <WorkflowGraph />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
