"use client";

import { useReveal } from "@/hooks/useReveal";

const cases = [
  {
    tag: "Automation",
    tagStyle: "bg-orange-500/15 text-orange-300 border border-orange-500/30",
    accentColor: "#f97316",
    accentBg: "border-l-orange-500",
    resultColor: "text-orange-300",
    title: "20 hrs/week of manual work → fully automated",
    client: "Customer onboarding team",
    challenge: "Email sequences sent manually from spreadsheets. Inconsistent follow-ups, low engagement, hours lost every day.",
    solution: "Built an n8n workflow that triggers email sequences on customer actions, logs responses, and handles all follow-up logic automatically.",
    metrics: [
      { value: "15+", label: "tasks automated daily", color: "text-orange-300" },
      { value: "40%", label: "email engagement up", color: "text-orange-300" },
      { value: "6 hrs", label: "reclaimed per week", color: "text-orange-300" },
    ],
    stack: ["n8n", "ConvertKit", "Email API"],
    delay: "delay-100",
  },
  {
    tag: "SaaS MVP",
    tagStyle: "bg-blue-500/15 text-blue-300 border border-blue-500/30",
    accentColor: "#3b82f6",
    accentBg: "border-l-blue-500",
    resultColor: "text-blue-300",
    title: "Job marketplace launched in 4 weeks, not 3 months",
    client: "Tech startup",
    challenge: "Needed to validate product-market fit fast without a traditional dev team. Required job postings, applicant matching, multi-role dashboards, and messaging.",
    solution: "Built a full Bubble.io app with all features, integrated Affinda for resume parsing, and shipped production-ready in under a month.",
    metrics: [
      { value: "4 wks", label: "brief to launch", color: "text-blue-300" },
      { value: "100+", label: "users in month 1", color: "text-blue-300" },
      { value: "3×", label: "faster than agency", color: "text-blue-300" },
    ],
    stack: ["Bubble.io", "Affinda API", "REST"],
    delay: "delay-200",
  },
  {
    tag: "WordPress",
    tagStyle: "bg-amber-500/15 text-amber-300 border border-amber-500/30",
    accentColor: "#f59e0b",
    accentBg: "border-l-amber-500",
    resultColor: "text-amber-300",
    title: "Dead email list → 200 new subscribers in 30 days",
    client: "Content creator / educator",
    challenge: "Fragmented WordPress blog, no email capture, broken ConvertKit integration. Deliverability issues meant emails weren't reaching inboxes.",
    solution: "Rebuilt on Kadence, placed ConvertKit forms across high-traffic pages, fixed SPF/DKIM records. Documented everything for independent updates.",
    metrics: [
      { value: "200+", label: "new subscribers", color: "text-amber-300" },
      { value: "100%", label: "deliverability restored", color: "text-amber-300" },
      { value: "0", label: "ongoing dependency", color: "text-amber-300" },
    ],
    stack: ["WordPress", "Kadence", "ConvertKit API"],
    delay: "delay-300",
  },
];

export default function CaseStudies() {
  const ref = useReveal();

  return (
    <section
      id="case-studies"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "#0F1E35" }}
    >
      <div className="section-container">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          Case studies
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-16">
          Real problems, real results
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <div
              key={c.title}
              className={`reveal ${c.delay} flex flex-col rounded-2xl overflow-hidden border-l-4 ${c.accentBg}`}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: `1px solid rgba(255,255,255,0.07)`,
                borderLeftColor: c.accentColor,
                borderLeftWidth: "3px",
              }}
            >
              {/* Header */}
              <div className="px-5 pt-5 pb-4">
                <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3 ${c.tagStyle}`}>
                  {c.tag}
                </span>
                <h3 className="text-white font-bold text-base leading-snug mb-1">{c.title}</h3>
                <p className="text-gray-600 text-xs">{c.client}</p>
              </div>

              {/* Challenge */}
              <div className="mx-5 mb-3 rounded-lg p-3.5 bg-red-950/30 border border-red-500/15">
                <p className="text-red-400 text-[10px] font-bold uppercase tracking-widest mb-1.5">Challenge</p>
                <p className="text-gray-400 text-xs leading-relaxed">{c.challenge}</p>
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-2 px-5 mb-3">
                <div className="h-px flex-1 bg-gradient-to-r from-red-500/20 to-teal/20" />
                <span className="text-teal text-xs font-bold">→</span>
                <div className="h-px flex-1 bg-gradient-to-r from-teal/20 to-transparent" />
              </div>

              {/* Solution */}
              <div className="mx-5 mb-4 rounded-lg p-3.5 bg-teal/5 border border-teal/15">
                <p className="text-teal text-[10px] font-bold uppercase tracking-widest mb-1.5">Solution</p>
                <p className="text-gray-400 text-xs leading-relaxed">{c.solution}</p>
              </div>

              {/* Metrics */}
              <div className="mt-auto mx-5 mb-4 grid grid-cols-3 gap-2 pt-4 border-t border-white/5">
                {c.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <p className={`font-extrabold text-xl leading-none ${m.color}`}>{m.value}</p>
                    <p className="text-gray-600 text-[10px] leading-tight mt-1">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Stack badges */}
              <div className="px-5 pb-5 flex flex-wrap gap-1.5">
                {c.stack.map((s) => (
                  <span key={s} className="text-[10px] text-gray-500 bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
