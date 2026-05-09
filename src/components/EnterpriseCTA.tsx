export default function EnterpriseCTA() {
  return (
    <section id="cta" className="relative isolate overflow-hidden border-b border-rule py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 fine-grid">
        <div className="aurora absolute -top-32 left-1/4 h-[640px] w-[640px] rounded-full bg-indigo/15 blur-[140px]" />
        <div className="aurora absolute -bottom-32 right-1/4 h-[480px] w-[480px] rounded-full bg-violet/15 blur-[140px]" style={{ animationDelay: "-6s" }} />
      </div>
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[68px]">
          Make AI part of how
          <br />
          <span className="bg-gradient-to-r from-indigo-2 via-violet to-aqua bg-clip-text text-transparent">
            your business operates.
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-ink-muted">
          Start in five minutes. Self-host on your terms. Talk to a solution architect when you're ready to scale.
        </p>

        <form className="mx-auto mt-10 grid max-w-xl gap-3 sm:grid-cols-[1fr_auto]">
          <input
            type="email"
            required
            placeholder="you@company.com"
            className="rounded-md border border-rule-stronger bg-bg-2 px-5 py-3.5 text-[14.5px] outline-none focus:border-indigo"
          />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-indigo px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:bg-indigo-2">
            Start building
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-ink-dim">
          <span>SOC 2 Type II</span><span aria-hidden="true">·</span>
          <span>Region-locked storage</span><span aria-hidden="true">·</span>
          <span>BYO model</span><span aria-hidden="true">·</span>
          <span>Cloud or self-host</span>
        </div>
      </div>
    </section>
  );
}
