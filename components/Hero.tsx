"use client";

import { useEffect, useRef, useState } from "react";

// Sequential animated workflow diagram
function WorkflowDiagram() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Step through 0→1→2→3 then loop
    const timings = [600, 1000, 1400];
    const timers = timings.map((t, i) =>
      setTimeout(() => setStep(i + 1), t)
    );
    const loop = setTimeout(() => setStep(0), 3200);
    const restart = setTimeout(() => {
      timings.forEach((t, i) =>
        setTimeout(() => setStep(i + 1), t)
      );
    }, 3400);
    return () => [...timers, loop, restart].forEach(clearTimeout);
  }, []);

  const nodeBase =
    "relative rounded-xl p-3 w-[72px] text-center z-10 transition-all duration-500 border";

  return (
    <div className="relative w-full select-none" aria-hidden="true">
      {/* SVG connector lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 100" fill="none" preserveAspectRatio="none">
        {/* Line 1 */}
        <line
          x1="90" y1="50" x2="150" y2="50"
          stroke={step >= 2 ? "#2FA4A9" : "rgba(255,255,255,0.08)"}
          strokeWidth="1.5"
          strokeDasharray="5 3"
          style={{ transition: "stroke 0.4s ease" }}
        />
        <polygon
          points="150,46 158,50 150,54"
          fill={step >= 2 ? "#2FA4A9" : "rgba(255,255,255,0.08)"}
          style={{ transition: "fill 0.4s ease" }}
        />
        {/* Line 2 */}
        <line
          x1="210" y1="50" x2="270" y2="50"
          stroke={step >= 3 ? "#4ade80" : "rgba(255,255,255,0.08)"}
          strokeWidth="1.5"
          strokeDasharray="5 3"
          style={{ transition: "stroke 0.4s ease" }}
        />
        <polygon
          points="270,46 278,50 270,54"
          fill={step >= 3 ? "#4ade80" : "rgba(255,255,255,0.08)"}
          style={{ transition: "fill 0.4s ease" }}
        />
      </svg>

      <div className="relative flex items-center justify-between py-6 px-2">
        {/* Node 1 — trigger */}
        <div
          className={`${nodeBase} ${
            step >= 1
              ? "bg-red-500/15 border-red-500/40 shadow-lg shadow-red-500/10 scale-105"
              : "bg-white/3 border-white/8 opacity-40"
          }`}
        >
          <div className="w-8 h-8 mx-auto mb-1.5 rounded-lg bg-red-500/20 flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className="text-gray-400 text-[9px] leading-tight font-medium">Trigger</p>
          {step >= 1 && (
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-red-400 border-2 border-navy animate-ping" />
          )}
        </div>

        {/* Node 2 — n8n */}
        <div
          className={`${nodeBase} ${
            step >= 2
              ? "bg-teal/15 border-teal/40 shadow-lg shadow-teal/10 scale-105"
              : "bg-white/3 border-white/8 opacity-40"
          }`}
        >
          <div className="w-8 h-8 mx-auto mb-1.5 rounded-lg bg-teal/20 flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2FA4A9" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <p className="text-gray-400 text-[9px] leading-tight font-medium">n8n</p>
          {step >= 2 && (
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-teal border-2 border-navy animate-ping" />
          )}
        </div>

        {/* Node 3 — done */}
        <div
          className={`${nodeBase} ${
            step >= 3
              ? "bg-green-500/15 border-green-500/40 shadow-xl shadow-green-500/20 scale-110"
              : "bg-white/3 border-white/8 opacity-40"
          }`}
          style={step >= 3 ? { boxShadow: "0 0 24px rgba(74,222,128,0.25)" } : {}}
        >
          <div className="w-8 h-8 mx-auto mb-1.5 rounded-lg bg-green-500/20 flex items-center justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p className={`text-[9px] leading-tight font-bold ${step >= 3 ? "text-green-400" : "text-gray-400"}`}>
            Done ✓
          </p>
          {step >= 3 && (
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-green-400 border-2 border-navy" />
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-1 pb-1">
        <div className="flex items-center gap-1.5">
          <span className="glow-dot w-1.5 h-1.5 rounded-full bg-green-400 block" />
          <span className="text-green-400 text-[10px] font-medium">
            {step === 0 ? "waiting..." : step === 1 ? "triggered" : step === 2 ? "processing..." : "completed"}
          </span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{ background: step >= s ? "#2FA4A9" : "rgba(255,255,255,0.1)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Stats anchored as glass cards
const stats = [
  { value: "100%", label: "Job Success", color: "text-green-400", bg: "bg-green-400/10 border-green-400/20" },
  { value: "15+", label: "Jobs Done", color: "text-teal", bg: "bg-teal/10 border-teal/20" },
  { value: "5 yrs", label: "Experience", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  { value: "~4 hrs", label: "Response", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20" },
];

export default function Hero() {
  return (
    <section className="relative bg-navy text-white pt-28 pb-20 px-6 overflow-hidden">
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
                href="/contact"
                className="glass glass-hover text-white font-semibold px-7 py-3.5 rounded-xl text-center"
              >
                See if this is a fit →
              </a>
            </div>

            {/* Stats row — anchored glass cards */}
            <div className="grid grid-cols-4 gap-3 mt-10 reveal visible delay-500">
              {stats.map((s) => (
                <div key={s.label} className={`glass rounded-xl p-3 text-center border ${s.bg}`}>
                  <p className={`font-extrabold text-base leading-none ${s.color}`}>{s.value}</p>
                  <p className="text-gray-500 text-[10px] mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — animated visual */}
          <div className="flex flex-col gap-4 reveal visible delay-300">
            {/* Workflow diagram */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Live workflow</p>
                <span className="flex items-center gap-1.5 text-green-400 text-[10px] font-medium">
                  <span className="glow-dot w-1.5 h-1.5 rounded-full bg-green-400 block" />
                  running
                </span>
              </div>
              <WorkflowDiagram />
            </div>

            {/* Before / After */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-4 border border-red-500/20 bg-red-950/20">
                <p className="text-red-400 text-xs font-bold uppercase tracking-widest mb-3">Before</p>
                <ul className="space-y-1.5 text-gray-400 text-xs">
                  <li className="flex items-start gap-1.5"><span className="text-red-400 shrink-0">✕</span>Manual data entry</li>
                  <li className="flex items-start gap-1.5"><span className="text-red-400 shrink-0">✕</span>Broken handoffs</li>
                  <li className="flex items-start gap-1.5"><span className="text-red-400 shrink-0">✕</span>20+ hrs/week wasted</li>
                </ul>
              </div>
              <div className="rounded-xl p-4 border border-green-500/20 bg-green-950/20">
                <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">After</p>
                <ul className="space-y-1.5 text-gray-400 text-xs">
                  <li className="flex items-start gap-1.5"><span className="text-green-400 shrink-0">✓</span>Self-running workflows</li>
                  <li className="flex items-start gap-1.5"><span className="text-green-400 shrink-0">✓</span>All tools in sync</li>
                  <li className="flex items-start gap-1.5"><span className="text-green-400 shrink-0">✓</span>Team on real work</li>
                </ul>
              </div>
            </div>

            {/* Top Rated badge */}
            <div className="glass rounded-xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-teal/20 border border-teal/30 flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#2FA4A9" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Top Rated on Upwork</p>
                <p className="text-gray-500 text-xs">100% Job Success · ID Verified · 15 completed jobs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
