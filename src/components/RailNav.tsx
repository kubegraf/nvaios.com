export default function RailNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-7">
          <a href="#top" className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-bg-3 ring-1 ring-rule-strong">
              <svg width="14" height="14" viewBox="0 0 64 64" fill="none">
                <path d="M14 48V16h6l24 24V16h6v32h-6L20 24v24z" fill="url(#g)" />
                <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a5b4fc" /><stop offset="100%" stopColor="#6366f1" /></linearGradient></defs>
              </svg>
            </span>
            <span className="text-[15px] font-semibold tracking-tight">Nvaios</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {["Platform", "Build", "Operate", "Security", "Customers", "Docs"].map((l) => (
              <a key={l} href="#" className="rounded-md px-3 py-1.5 text-[13.5px] text-ink-muted transition-colors hover:bg-bg-3 hover:text-ink">
                {l}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-[13.5px] text-ink-muted hover:text-ink md:inline">Sign in</a>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-md border border-rule-stronger bg-bg-3 px-3.5 py-1.5 text-[13px] font-medium hover:bg-bg-4">
            Get a demo
          </a>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-indigo px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[0_0_22px_rgba(99,102,241,0.35)] hover:bg-indigo-2">
            Start building
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
    </header>
  );
}
