"use client";

import { useReveal } from "@/hooks/useReveal";

const fits = [
  "Founders building MVP / SaaS products",
  "Teams with 5–50 people drowning in manual work",
  "Companies integrating multiple tools (Airtable, CRM, email, payments)",
  "Businesses wanting custom automation without hiring full dev teams",
];

const notFits = [
  "Simple landing page tweaks (use Webflow)",
  "Enterprise needing dedicated teams (use agencies)",
];

export default function WhoFor() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "linear-gradient(180deg, #0F1E35 0%, #162d4a 100%)" }}
    >
      <div className="section-container">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          Is this for you?
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-16">
          This works best for
        </h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-3xl">
          <div className="reveal delay-100">
            <ul className="space-y-4">
              {fits.map((f) => (
                <li key={f} className="flex items-start gap-3 text-gray-300">
                  <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-teal/20 border border-teal/40 flex items-center justify-center text-teal text-xs">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal delay-200">
            <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-5">Not a fit for</p>
            <ul className="space-y-4">
              {notFits.map((n) => (
                <li key={n} className="flex items-start gap-3 text-gray-500">
                  <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-xs">✕</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
