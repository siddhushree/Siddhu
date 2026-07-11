import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#08080E",
        surface: "#111118",
        "surface-2": "#1A1A24",
        border: "#2A2A38",
        accent: "#7C3AED",
        "accent-2": "#F43F5E",
        "text-primary": "#F4F4F5",
        "text-muted": "#71717A",
        "text-subtle": "#3F3F46",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "border-glow": "borderGlow 2.5s ease-in-out infinite",
        "cursor-blink": "cursorBlink 1s step-end infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        borderGlow: {
          "0%, 100%": {
            boxShadow: "0 0 0px rgba(124, 58, 237, 0)",
            borderColor: "rgba(124, 58, 237, 0.25)",
          },
          "50%": {
            boxShadow: "0 0 20px rgba(124, 58, 237, 0.35), inset 0 0 20px rgba(124, 58, 237, 0.05)",
            borderColor: "rgba(124, 58, 237, 0.8)",
          },
        },
        cursorBlink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
