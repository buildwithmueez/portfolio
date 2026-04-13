"use client";

import { useReveal } from "@/hooks/useReveal";

export default function CTABottom() {
  const ref = useReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-32 px-6 overflow-hidden text-center"
      style={{ background: "linear-gradient(135deg, #0d1b2e 0%, #0f2a3f 50%, #0d1b2e 100%)" }}
    >
      {/* Glow blobs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[600px] h-[300px] bg-teal/10 rounded-full blur-3xl" />
      </div>

      {/* Floating ring */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-teal/5 animate-spin-slow pointer-events-none" aria-hidden="true" />

      <div className="section-container relative z-10 max-w-2xl">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-4">
          Let's talk
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-extrabold text-white mb-5 leading-tight">
          Ready to build something that{" "}
          <span className="gradient-text">scales?</span>
        </h2>
        <p className="reveal delay-200 text-gray-400 text-lg mb-12 max-w-lg mx-auto">
          Tell me what you're working on. I'll give you an honest assessment and a clear roadmap — no pitch, no pressure.
        </p>
        <div className="reveal delay-300 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://calendly.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-teal hover:bg-teal-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-teal/20 hover:shadow-teal/40 hover:-translate-y-0.5"
          >
            Schedule a call to scope your project
          </a>
          <a
            href="mailto:reach.abdulmueez@gmail.com"
            className="glass glass-hover text-white font-semibold px-8 py-4 rounded-xl"
          >
            Send me details
          </a>
        </div>
      </div>
    </section>
  );
}
