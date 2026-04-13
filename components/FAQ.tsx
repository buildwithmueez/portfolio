"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

const faqs = [
  {
    q: "What does a project typically cost?",
    a: "Depends on scope. Automation workflows: $500–2k. Website + integration: $1k–3k. MVP SaaS: $2k–5k. After a 15-minute call I'll give you a fixed quote — no hourly surprises.",
  },
  {
    q: "What's your process from first call to launch?",
    a: "We start with a scoping call to map your workflow and identify the right problem to solve first. Then I design and build the solution, share progress along the way, and deploy with full documentation. Most projects are 2–6 weeks.",
  },
  {
    q: "Will I be able to maintain it myself?",
    a: "Yes. Every project ships with documentation and a recorded walkthrough. Simple changes you can handle yourself. Bigger ones we scope together — no lock-in.",
  },
  {
    q: "What if the scope changes mid-project?",
    a: "It happens. We'll discuss what changed, agree on the impact to timeline and cost, and move forward. Nothing gets added silently.",
  },
  {
    q: "Which platforms do you work with?",
    a: "Bubble, n8n, Make, WordPress, and custom Node.js/Python. If you need something outside that, I'll tell you upfront rather than pretend I can do it.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useReveal();

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "#0F1E35" }}
    >
      <div className="section-container max-w-2xl">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-12">
          Common questions
        </h2>

        <div className="reveal delay-200 space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-6 py-5 flex justify-between items-center font-medium text-white hover:text-teal transition-colors text-base"
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <span
                  className="text-teal text-xl ml-4 shrink-0 transition-transform duration-300"
                  style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: open === i ? "200px" : "0px" }}
              >
                <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
