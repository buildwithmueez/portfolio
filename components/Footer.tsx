import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
];

const socials = [
  {
    href: "https://www.upwork.com/freelancers/~011a8c044ea38f3ec1",
    label: "Upwork",
    color: "hover:border-green-400/50 hover:bg-green-400/10 hover:text-green-400",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/in/buildwithmueez/",
    label: "LinkedIn",
    color: "hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-blue-400",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: "https://github.com/buildwithmueez",
    label: "GitHub",
    color: "hover:border-purple-400/50 hover:bg-purple-400/10 hover:text-purple-400",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-white/5 pt-16 pb-8 px-6"
      style={{ background: "rgba(10, 18, 30, 0.98)" }}
    >
      <div className="section-container">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Info */}
          <div className="md:col-span-1">
            <p className="text-white font-extrabold text-lg mb-1">
              Mueez<span className="text-teal">.</span>
            </p>
            <p className="text-teal text-xs font-semibold uppercase tracking-widest mb-3">
              Full-Stack Automation Specialist
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Building scalable workflows for founders and teams.
            </p>
            {/* Social icons with glassmorphism */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-500 border border-white/8 transition-all duration-300 ${s.color}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-white text-sm font-semibold mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-500 hover:text-teal text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-white text-sm font-semibold mb-4">Contact</p>
            <ul className="space-y-2.5 text-sm text-gray-500">
              <li>
                <a href="mailto:reach.abdulmueez@gmail.com" className="hover:text-teal transition-colors break-all">
                  reach.abdulmueez@gmail.com
                </a>
              </li>
              <li>Vehari, Pakistan · UTC+5</li>
              <li className="flex items-center gap-1.5">
                <span className="glow-dot w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                Open to new projects
              </li>
            </ul>
          </div>

          {/* Upwork badges */}
          <div>
            <p className="text-white text-sm font-semibold mb-4">On Upwork</p>
            <div className="flex flex-col gap-2 mb-4">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-green-400 bg-green-400/10 border border-green-400/20 px-3 py-1.5 rounded-full w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                100% Job Success
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-teal bg-teal/10 border border-teal/20 px-3 py-1.5 rounded-full w-fit">
                ★ Top Rated
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-300 bg-blue-400/10 border border-blue-400/20 px-3 py-1.5 rounded-full w-fit">
                ✓ ID Verified
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Abdul Mueez. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Vehari, Pakistan · Available worldwide</p>
        </div>
      </div>
    </footer>
  );
}
