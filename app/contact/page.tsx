"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

const projectTypes = [
  "Automation Workflow",
  "SaaS MVP",
  "WordPress Development",
  "API Integration",
  "Other",
];

const budgets = ["Under $2K", "$2K – $5K", "$5K – $10K", "$10K+"];
const timelines = ["Urgent (1–2 weeks)", "Soon (2–4 weeks)", "Flexible (1–3 months)"];

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const ref = useReveal();
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: projectTypes[0],
    budget: budgets[0],
    timeline: timelines[0],
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setState("success");
        setForm({ name: "", email: "", projectType: projectTypes[0], budget: budgets[0], timeline: timelines[0], description: "" });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-white text-sm placeholder-gray-600 outline-none transition-all duration-200 focus:border-teal focus:shadow-[0_0_0_3px_rgba(47,164,169,0.15)]";
  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  return (
    <main>
      {/* Page header */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a121e 0%, #0F1E35 100%)" }}
      >
        <div className="absolute top-0 right-1/3 w-80 h-64 bg-teal/8 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="section-container relative z-10">
          <p className="text-teal text-sm font-semibold uppercase tracking-widest mb-3">Get in touch</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Let's build something{" "}
            <span className="gradient-text">that scales.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Send me a message or connect directly on Upwork. I reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Form + Upwork CTA */}
      <section
        ref={ref as React.RefObject<HTMLElement>}
        className="py-16 px-6"
        style={{ background: "#0F1E35" }}
      >
        <div className="section-container grid md:grid-cols-[1fr_380px] gap-10 items-start">
          {/* Contact form */}
          <div className="reveal delay-100 glass rounded-2xl p-8">
            <h2 className="text-white font-bold text-xl mb-6">Send me a message</h2>

            {state === "success" ? (
              <div className="text-center py-12">
                <div className="w-14 h-14 rounded-full bg-teal/20 border border-teal/40 flex items-center justify-center mx-auto mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2FA4A9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg mb-2">Message sent</p>
                <p className="text-gray-400 text-sm">I'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setState("idle")}
                  className="mt-6 text-teal text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-gray-400 text-xs font-medium mb-1.5">
                      Your name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-400 text-xs font-medium mb-1.5">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-gray-400 text-xs font-medium mb-1.5">
                    Project type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className={inputClass}
                    style={inputStyle}
                  >
                    {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="budget" className="block text-gray-400 text-xs font-medium mb-1.5">
                      Budget (optional)
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                    >
                      {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="timeline" className="block text-gray-400 text-xs font-medium mb-1.5">
                      Timeline (optional)
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      className={inputClass}
                      style={inputStyle}
                    >
                      {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-gray-400 text-xs font-medium mb-1.5">
                    Tell me about your project <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="What are you trying to solve? What tools are you using? What does success look like?"
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                  />
                </div>

                {state === "error" && (
                  <p className="text-red-400 text-sm">Something went wrong. Try again or email me directly.</p>
                )}

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full bg-teal hover:bg-teal-light disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-teal/20 hover:shadow-teal/40"
                >
                  {state === "loading" ? "Sending..." : "Get In Touch"}
                </button>
              </form>
            )}
          </div>

          {/* Upwork CTA */}
          <div className="reveal delay-200 flex flex-col gap-5">
            {/* Upwork card */}
            <div className="glass glass-hover rounded-2xl p-7">
              <p className="text-white font-bold text-lg mb-2">Ready to hire immediately?</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Prefer to hire through Upwork? My profile is verified, reviewed, and ready to go.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  100% Job Success
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-teal bg-teal/10 border border-teal/20 px-3 py-1.5 rounded-full">
                  ★ Top Rated
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-300 bg-blue-400/10 border border-blue-400/20 px-3 py-1.5 rounded-full">
                  ✓ ID Verified
                </span>
              </div>

              <a
                href="https://www.upwork.com/freelancers/~011a8c044ea38f3ec1"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-teal hover:bg-teal-light text-white font-semibold py-3 rounded-xl text-center transition-all duration-300 shadow-lg shadow-teal/20 hover:shadow-teal/40 hover:-translate-y-0.5 mb-6"
              >
                View Upwork Profile →
              </a>

              <div className="space-y-2.5 pt-5 border-t border-white/5">
                {[
                  ["Response time", "~4 hours average"],
                  ["Timezone", "UTC+5 (Vehari, Pakistan)"],
                  ["Availability", "Open to new projects"],
                  ["Rate", "$27/hr · Fixed price available"],
                  ["Languages", "English, Urdu, Hindi"],
                  ["Completed jobs", "15 · all 5-star"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-300 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick note */}
            <div className="glass rounded-2xl p-6">
              <p className="text-teal text-xs font-semibold uppercase tracking-widest mb-2">Not sure yet?</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Send me a message with your project details and I'll reply within 24 hours with an honest assessment — no pitch, no pressure.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
