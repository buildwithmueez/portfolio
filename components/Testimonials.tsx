"use client";

import { useReveal } from "@/hooks/useReveal";

const testimonials = [
  {
    quote: "I've worked with Mueez across multiple projects now, and he continues to deliver high-quality work with a strong attention to detail. He provided a clear breakdown of scope, timeline, and effort upfront, and followed through exactly as outlined. Communication was smooth throughout.",
    name: "Todd Gerundo",
    context: "The Bionic Perspective · WordPress & ConvertKit",
    delay: "delay-100",
  },
  {
    quote: "Abdul Mueez was an absolute pleasure to work with. He's incredibly knowledgeable in Bubble and exceeded every expectation we had. His professionalism truly blew us away — the entire team was impressed by his work ethic, attention to detail, and commitment to excellence.",
    name: "Verified Client",
    context: "Bubble.io Rebuild + Airtable Integration",
    delay: "delay-200",
  },
  {
    quote: "Great work, he went above and beyond what was required. Abdul was also very patient and understood what was requested. He pushed till the issue was solved.",
    name: "Verified Client",
    context: "n8n Social Media Publishing Workflow",
    delay: "delay-300",
  },
  {
    quote: "Absolutely amazing, don't think twice — you don't want to miss an opportunity to work with him. There's a reason I gave a 250% tip.",
    name: "Verified Client",
    context: "WordPress Developer · Website Updates",
    delay: "delay-400",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#2FA4A9" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "#0F1E35" }}
    >
      <div className="section-container">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          Testimonials
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-4">
          What clients say
        </h2>
        <p className="reveal delay-200 text-gray-500 text-sm mb-14">
          15 completed jobs · 100% Job Success · Top Rated on Upwork
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`reveal ${t.delay} glass glass-hover rounded-2xl p-6 flex flex-col`}
            >
              <Stars />
              <span className="text-teal/20 text-5xl font-serif leading-none mb-1 select-none" aria-hidden="true">"</span>
              <p className="text-gray-300 text-sm leading-relaxed flex-1">{t.quote}</p>
              <div className="border-t border-white/5 pt-4 mt-5">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-gray-500 text-xs mt-0.5">{t.context} · via Upwork</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
