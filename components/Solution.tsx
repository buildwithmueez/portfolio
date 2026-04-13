"use client";

import { useReveal } from "@/hooks/useReveal";

const steps = [
  {
    number: "01",
    title: "Audit & Understand",
    body: "Map your current workflow, identify bottlenecks, and pinpoint the exact problem worth solving first.",
    delay: "delay-100",
  },
  {
    number: "02",
    title: "Design & Build",
    body: "Create a custom solution — automation, app, or integration — that fits your exact process. No bloat, no overcomplicated systems.",
    delay: "delay-200",
  },
  {
    number: "03",
    title: "Deploy & Support",
    body: "Launch cleanly, document everything, and provide support so it runs without hand-holding.",
    delay: "delay-300",
  },
];

export default function Solution() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "#0F1E35" }}
    >
      <div className="section-container">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          How it works
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-16">
          The approach
        </h2>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-8 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-teal/0 via-teal/30 to-teal/0 pointer-events-none" aria-hidden="true" />

          {steps.map((step) => (
            <div key={step.number} className={`reveal ${step.delay} glass glass-hover rounded-2xl p-8 relative`}>
              <div className="w-12 h-12 rounded-full bg-teal/10 border border-teal/30 flex items-center justify-center text-teal font-bold text-sm mb-6">
                {step.number}
              </div>
              <h3 className="font-semibold text-white text-lg mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
