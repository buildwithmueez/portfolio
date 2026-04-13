"use client";

import { useEffect, useRef } from "react";

// Animated workflow diagram nodes
function WorkflowDiagram() {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none" aria-hidden="true">
      {/* Connecting SVG lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 160" fill="none">
        <path
          className="flow-line animate"
          d="M 80 80 L 160 80"
          stroke="#2FA4A9"
          strokeWidth="2"
          strokeDasharray="8 4"
        />
        <path
          className="flow-line animate"
          style={{ transitionDelay: "0.4s" }}
          d="M 240 80 L 320 80"
          stroke="#2FA4A9"
          strokeWidth="2"
          strokeDasharray="8 4"
        />
        {/* Arrow heads */}
        <polygon points="160,75 170,80 160,85" fill="#2FA4A9" opacity="0.8" />
        <polygon points="320,75 330,80 320,85" fill="#2FA4A9" opacity="0.8" />
      </svg>

      {/* Nodes */}
      <div className="relative flex items-center justify-between px-4 py-8">
        {/* Node 1 — trigger */}
        <div className="glass glass-hover rounded-xl p-3 w-20 text-center z-10 animate-float" style={{ animationDelay: "0s" }}>
          <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-red-500/20 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className="text-gray-400 text-[10px] leading-tight">Manual<br />trigger</p>
        </div>

        {/* Node 2 — n8n */}
        <div className="glass glass-hover rounded-xl p-3 w-20 text-center z-10 animate-float" style={{ animationDelay: "0.6s" }}>
          <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-teal/20 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2FA4A9" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <p className="text-gray-400 text-[10px] leading-tight">n8n<br />workflow</p>
        </div>

        {/* Node 3 — output */}
        <div className="glass glass-hover rounded-xl p-3 w-20 text-center z-10 animate-float animate-pulse_glow" style={{ animationDelay: "1.2s" }}>
          <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-green-500/20 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p className="text-gray-400 text-[10px] leading-tight">Auto<br />done</p>
        </div>
      </div>

      {/* Live indicator */}
      <div className="absolute top-2 right-2 flex items-center gap-1.5">
        <span className="glow-dot w-2 h-2 rounded-full bg-green-400 block" />
        <span className="text-green-400 text-[10px] font-medium">live</span>
      </div>
    </div>
  );
}

// Scrolling metric ticker — real numbers from Upwork profile
const metrics = [
  { value: "100%", label: "job success" },
  { value: "15+", label: "completed jobs" },
  { value: "5 yrs", label: "experience" },
  { value: "4 wks", label: "MVP to launch" },
  { value: "250%", label: "tip received" },
  { value: "0 hrs", label: "manual work left" },
  { value: "Top Rated", label: "on Upwork" },
  { value: "~4 hrs", label: "avg response" },
];

function MetricTicker() {
  return (
    <div className="overflow-hidden w-full mt-8" aria-hidden="true">
      <div className="flex gap-6 animate-[scroll_20s_linear_infinite] w-max">
        {[...metrics, ...metrics].map((m, i) => (
          <div key={i} className="glass rounded-lg px-4 py-2 flex items-center gap-2 shrink-0">
            <span className="text-teal font-extrabold text-sm">{m.value}</span>
            <span className="text-gray-500 text-xs">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Trigger flow-line animations on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll(".flow-line").forEach((el) => el.classList.add("animate"));
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy text-white pt-28 pb-20 px-6 overflow-hidden"
    >
      {/* Background glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal/5 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <p className="text-teal text-sm font-semibold uppercase tracking-widest mb-5 reveal visible">
              Automation · Integrations · No-Code Apps
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.1] mb-6 reveal visible delay-100">
              Complex automations{" "}
              <span className="gradient-text">simplified.</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-4 reveal visible delay-200">
              Todd Gerundo went from{" "}
              <span className="text-white font-semibold">20 hrs/week of manual work</span> to fully
              automated — in weeks, not months.
            </p>

            <p className="text-gray-400 text-base leading-relaxed mb-10 reveal visible delay-300">
              I help founders and teams replace repetitive work with systems that run themselves.
              n8n, Bubble, Make, and custom code — right tool, right problem.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 reveal visible delay-400">
              <a
                href="#case-studies"
                className="bg-teal hover:bg-teal-light text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-300 text-center shadow-lg shadow-teal/20 hover:shadow-teal/40"
              >
                See the work
              </a>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover text-white font-semibold px-7 py-3.5 rounded-xl text-center"
              >
                See if this is a fit →
              </a>
            </div>
          </div>

          {/* Right — animated visual */}
          <div className="flex flex-col gap-6 reveal visible delay-300">
            {/* Workflow diagram */}
            <div className="glass rounded-2xl p-6">
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-4">
                Workflow running
              </p>
              <WorkflowDiagram />
            </div>

            {/* Before / After */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl p-4 border border-red-500/20 bg-red-950/20">
                <p className="text-red-400 text-xs font-bold uppercase tracking-widest mb-3">Before</p>
                <ul className="space-y-1.5 text-gray-400 text-xs">
                  <li className="flex items-start gap-1.5"><span className="text-red-400 shrink-0">✕</span>Manual data entry</li>
                  <li className="flex items-start gap-1.5"><span className="text-red-400 shrink-0">✕</span>Broken handoffs</li>
                  <li className="flex items-start gap-1.5"><span className="text-red-400 shrink-0">✕</span>20+ hrs/week wasted</li>
                </ul>
              </div>
              <div className="rounded-xl p-4 border border-teal/20 bg-teal/5">
                <p className="text-teal text-xs font-bold uppercase tracking-widest mb-3">After</p>
                <ul className="space-y-1.5 text-gray-400 text-xs">
                  <li className="flex items-start gap-1.5"><span className="text-teal shrink-0">✓</span>Self-running workflows</li>
                  <li className="flex items-start gap-1.5"><span className="text-teal shrink-0">✓</span>All tools in sync</li>
                  <li className="flex items-start gap-1.5"><span className="text-teal shrink-0">✓</span>Team back on real work</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling metric ticker */}
        <MetricTicker />
      </div>

      <style jsx>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
