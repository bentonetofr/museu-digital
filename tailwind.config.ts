import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#08080e",
          elevated: "#0f0f1a",
          card: "#12121f",
          glass: "rgba(255,255,255,0.035)",
        },
        gold: {
          DEFAULT: "#c9a96e",
          light: "#e2c898",
          dark: "#9a7a45",
          glow: "rgba(201,169,110,0.25)",
        },
        crimson: {
          DEFAULT: "#9b1a2a",
          light: "#c5243a",
          glow: "rgba(155,26,42,0.3)",
        },
        arcane: {
          DEFAULT: "#6b4fa0",
          light: "#8a6bc4",
          glow: "rgba(107,79,160,0.25)",
        },
        ink: {
          50: "#f0ebe3",
          100: "#e2d8cc",
          200: "#c9b99e",
          300: "#b09a70",
          400: "#967b49",
          500: "#7a6035",
          600: "#5d4822",
          700: "#3d2e13",
          800: "#1e1609",
          900: "#0a0704",
        },
        text: {
          primary: "#ede6da",
          secondary: "#a89880",
          muted: "#6b5e4e",
          accent: "#c9a96e",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-crimson)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        gold: "0 0 20px rgba(201,169,110,0.15), 0 0 60px rgba(201,169,110,0.05)",
        "gold-sm": "0 0 10px rgba(201,169,110,0.2)",
        arcane:
          "0 0 20px rgba(107,79,160,0.2), 0 0 60px rgba(107,79,160,0.05)",
        card: "0 4px 24px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)",
        "card-hover":
          "0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(201,169,110,0.1)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(201,169,110,0.1)" },
          "50%": { boxShadow: "0 0 30px rgba(201,169,110,0.3)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
