"use client";

import { useReveal } from "@/hooks/useReveal";

const fits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: "Founders building MVP / SaaS",
    body: "You need to validate fast without a full dev team. I'll ship it in weeks.",
    color: "text-teal",
    bg: "bg-teal/5 border-teal/15",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Teams drowning in manual work",
    body: "5–50 people doing work that should be automated. I'll fix that.",
    color: "text-blue-400",
    bg: "bg-blue-500/5 border-blue-500/15",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>
      </svg>
    ),
    title: "Multi-tool integration projects",
    body: "Airtable, CRM, email, payments — I'll connect them so data flows automatically.",
    color: "text-amber-400",
    bg: "bg-amber-500/5 border-amber-500/15",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "Custom automation without a dev team",
    body: "You want the result of a dev team without the overhead. That's exactly what I do.",
    color: "text-purple-400",
    bg: "bg-purple-500/5 border-purple-500/15",
  },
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
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-14">
          This works best for
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 mb-12">
          {fits.map((f, i) => (
            <div
              key={f.title}
              className={`reveal delay-${(i + 1) * 100} glass glass-hover rounded-2xl p-5 border ${f.bg} group`}
            >
              <div className={`${f.color} mb-4 transition-transform duration-300 group-hover:scale-110`}>
                {f.icon}
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">{f.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>

        {/* Not a fit — compact */}
        <div className="reveal delay-500 glass rounded-xl p-5 max-w-lg">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-3">Not a fit for</p>
          <ul className="space-y-2">
            {notFits.map((n) => (
              <li key={n} className="flex items-center gap-2.5 text-gray-500 text-sm">
                <span className="w-4 h-4 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-[10px] shrink-0">✕</span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
