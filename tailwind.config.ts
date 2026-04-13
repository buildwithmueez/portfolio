import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F1E35",
        "navy-mid": "#1E3A5F",
        teal: "#2FA4A9",
        "teal-light": "#3bbfc5",
        "teal-dim": "#1a6b6f",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulse_glow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(47,164,169,0)" },
          "50%": { boxShadow: "0 0 24px 4px rgba(47,164,169,0.25)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "flow-right": {
          "0%": { strokeDashoffset: "200" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        float: "float 4s ease-in-out infinite",
        pulse_glow: "pulse_glow 2.5s ease-in-out infinite",
        "spin-slow": "spin-slow 8s linear infinite",
        "flow-right": "flow-right 1.5s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
