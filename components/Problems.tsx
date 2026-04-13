"use client";

import { useReveal } from "@/hooks/useReveal";

function IconClock() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function IconDisconnect() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

function IconPuzzle() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

const problems = [
  {
    Icon: IconClock,
    title: "Manual processes eat your team's time",
    body: "Data gets copied between tools by hand. Every step is a chance for error, and those hours add up fast — time your team could spend on actual work.",
    delay: "delay-100",
  },
  {
    Icon: IconDisconnect,
    title: "Your tools don't talk to each other",
    body: "You're juggling 5+ platforms with no real sync. Critical info falls through the cracks between systems, and nobody has a single source of truth.",
    delay: "delay-200",
  },
  {
    Icon: IconPuzzle,
    title: "Off-the-shelf solutions don't fit",
    body: "Generic templates and plugins weren't built for how you work. Custom quotes from agencies start at $10k and take months to deliver.",
    delay: "delay-300",
  },
];

export default function Problems() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-28 px-6 bg-navy-mid diagonal-top diagonal-bottom overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0F1E35 0%, #162d4a 100%)" }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(47,164,169,1) 1px, transparent 1px), linear-gradient(90deg, rgba(47,164,169,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          Sound familiar?
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-16">
          What usually gets in the way
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p) => (
            <div
              key={p.title}
              className={`reveal ${p.delay} glass glass-hover rounded-2xl p-8 group`}
            >
              <div className="text-red-400 mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <p.Icon />
              </div>
              <h3 className="font-semibold text-white text-lg mb-3">{p.title}</h3>
              <p className="text-gray-400 text-base leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
