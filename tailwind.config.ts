import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep premium dark tones
        smoke: {
          50: "#f0f0f0",
          100: "#d9d9d9",
          200: "#b3b3b3",
          300: "#8c8c8c",
          400: "#666666",
          500: "#404040",
          600: "#2a2a2a",
          700: "#1a1a1a",
          800: "#111111",
          900: "#08080b",
          950: "#050507",
        },
        // Neon fuchsia/magenta — primary accent (Tjoef Shop brand)
        vapor: {
          50:  "#fdf4ff",
          100: "#fae8ff",
          200: "#f5d0fe",
          300: "#f0abfc",
          400: "#e879f9",
          500: "#d946ef",
          600: "#c026d3",
          700: "#a21caf",
          800: "#86198f",
          900: "#701a75",
          950: "#4a044e",
        },
        // Electric teal/cyan accent
        neon: {
          50: "#f0fffe",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        // Ember orange — warmth accent
        ember: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        // Fuchsia pop — special accent
        fuchsia: {
          400: "#e879f9",
          500: "#d946ef",
          600: "#c026d3",
        },
      },
      backgroundImage: {
        "smoke-gradient":
          "linear-gradient(135deg, #08080b 0%, #120828 50%, #08080b 100%)",
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(217,70,239,0.14) 0%, rgba(8,8,11,0) 70%)",
        "card-gradient":
          "linear-gradient(145deg, rgba(40,5,50,0.7) 0%, rgba(15,15,20,0.95) 100%)",
        "glow-purple":
          "radial-gradient(ellipse, rgba(217,70,239,0.35) 0%, transparent 65%)",
        "glow-teal":
          "radial-gradient(ellipse, rgba(20,184,166,0.25) 0%, transparent 65%)",
        "glow-fuchsia":
          "radial-gradient(ellipse, rgba(217,70,239,0.2) 0%, transparent 65%)",
        "surface-gradient":
          "linear-gradient(180deg, rgba(217,70,239,0.05) 0%, transparent 100%)",
      },
      animation: {
        "smoke-rise": "smokeRise 10s ease-out infinite",
        "smoke-drift": "smokeDrift 14s ease-in-out infinite",
        "glow-pulse": "glowPulse 4s ease-in-out infinite",
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "shimmer": "shimmer 2.5s linear infinite",
        "scan-line": "scanLine 8s linear infinite",
        "border-glow": "borderGlow 3s ease-in-out infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        smokeRise: {
          "0%": { opacity: "0", transform: "translateY(0) scaleX(1) rotate(0deg)" },
          "20%": { opacity: "0.35", transform: "translateY(-70px) scaleX(1.3) rotate(3deg)" },
          "60%": { opacity: "0.15", transform: "translateY(-160px) scaleX(2) rotate(-2deg)" },
          "100%": { opacity: "0", transform: "translateY(-260px) scaleX(2.8) rotate(4deg)" },
        },
        smokeDrift: {
          "0%": { transform: "translateX(0) translateY(0)" },
          "33%": { transform: "translateX(25px) translateY(-12px)" },
          "66%": { transform: "translateX(-18px) translateY(-24px)" },
          "100%": { transform: "translateX(0) translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.5", filter: "blur(25px)" },
          "50%": { opacity: "0.9", filter: "blur(40px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1200px 0" },
          "100%": { backgroundPosition: "1200px 0" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        borderGlow: {
          "0%, 100%": { borderColor: "rgba(217,70,239,0.35)", boxShadow: "0 0 12px rgba(217,70,239,0.12)" },
          "50%": { borderColor: "rgba(20,184,166,0.4)", boxShadow: "0 0 20px rgba(20,184,166,0.15)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.8)" },
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-bebas)", "sans-serif"],
        mono: ["'Courier New'", "Courier", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      letterSpacing: {
        "widest-2": "0.25em",
        "widest-3": "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
