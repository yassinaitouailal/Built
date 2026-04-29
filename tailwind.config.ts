import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bolt: {
          black: "#050505",
          ink: "#0a0a0a",
          coal: "#121212",
          steel: "#1a1a1a",
          ash: "#2a2a2a",
          red: "#e10600",
          blood: "#b00400",
          ember: "#ff2b1f",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.18em",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(225, 6, 0, 0.55)",
        glowSoft: "0 0 24px -10px rgba(225, 6, 0, 0.45)",
        ring: "inset 0 0 0 1px rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(225,6,0,0.18), transparent 60%)",
        "grid-fade":
          "linear-gradient(180deg, transparent, #050505 80%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 80px), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 80px)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
      },
      keyframes: {
        flicker: {
          "0%, 18%, 22%, 25%, 53%, 57%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.6" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRed: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(225,6,0,0.55)" },
          "50%": { boxShadow: "0 0 0 14px rgba(225,6,0,0)" },
        },
        bounceArrow: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.6" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
      },
      animation: {
        flicker: "flicker 4.5s linear infinite",
        scanline: "scanline 8s linear infinite",
        marquee: "marquee 30s linear infinite",
        pulseRed: "pulseRed 2.4s ease-out infinite",
        bounceArrow: "bounceArrow 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
