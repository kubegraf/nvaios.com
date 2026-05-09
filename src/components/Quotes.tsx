const QUOTES = [
  { quote: "Nvaios replaced four internal frameworks with one runtime. Our refund flow ships in days now, not quarters.", who: "Eva K.", role: "VP Engineering · Series C SaaS" },
  { quote: "The audit trail is the killer feature. Two regulator inspections passed with zero findings. Our auditors prefer the export.", who: "Marcus T.", role: "CISO · public fintech" },
  { quote: "Operators draft in the canvas, engineers harden in code. Same runtime. Both tribes finally agree.", who: "Lena J.", role: "Director of Ops · marketplace" },
];

export default function Quotes() {
  return (
    <section className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-3 lg:grid-cols-3">
          {QUOTES.map((q) => (
            <figure key={q.who} className="rounded-xl border border-rule bg-bg-2/60 p-7">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-2/60"><path d="M9.4 7H5a3 3 0 0 0-3 3v6h6v-6H5a4 4 0 0 1 4.4-3zm10 0H15a3 3 0 0 0-3 3v6h6v-6h-3a4 4 0 0 1 4.4-3z" /></svg>
              <blockquote className="mt-3 text-[15px] leading-relaxed">{q.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-rule pt-4">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo to-violet text-[13px] font-semibold text-white">{q.who.charAt(0)}</span>
                <div>
                  <div className="text-[13.5px] font-medium">{q.who}</div>
                  <div className="text-[12px] text-ink-dim">{q.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
