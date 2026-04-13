"use client";

import { useReveal } from "@/hooks/useReveal";

function IconTarget() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function IconWrench() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
  );
}

function IconBook() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

const values = [
  {
    Icon: IconTarget,
    title: "Solution-first",
    body: "I don't sell you features you don't need. We identify the core problem, solve that first, then scale. 100% Job Success on Upwork backs that up.",
    delay: "delay-100",
  },
  {
    Icon: IconWrench,
    title: "Right tool for the job",
    body: "Bubble, n8n, Make for speed. Node.js or Python when no-code hits its limits. Currently Technical Team Lead at HKS Techlabs — no dogma about the stack.",
    delay: "delay-200",
  },
  {
    Icon: IconClipboard,
    title: "Transparent scoping",
    body: "Clear breakdown of scope, timeline, and cost before any work starts. Clients consistently call out upfront communication in their reviews.",
    delay: "delay-300",
  },
  {
    Icon: IconBook,
    title: "Systems you own",
    body: "Everything ships with documentation and a walkthrough. One client said: \"provided a very helpful walkthrough so I can manage updates on my own.\"",
    delay: "delay-400",
  },
];

export default function WhyMe() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0d1b2e 0%, #162d4a 50%, #0d1b2e 100%)" }}
    >
      {/* Spinning ring decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full border border-teal/10 animate-spin-slow pointer-events-none" aria-hidden="true" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-64 h-64 rounded-full border border-teal/5 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "12s" }} aria-hidden="true" />

      <div className="section-container relative z-10">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          The difference
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-16">
          Why this works differently
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {values.map((v) => (
            <div key={v.title} className={`reveal ${v.delay} group`}>
              {/* Icon with glow ring on hover */}
              <div className="w-12 h-12 rounded-xl glass glass-hover flex items-center justify-center text-teal mb-5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-teal/20">
                <v.Icon />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{v.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
