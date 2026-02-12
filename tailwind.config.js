/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: [
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          '"Book Antiqua"',
          "Palatino",
          "serif",
        ],
        body: ['"Segoe UI"', "Tahoma", "Geneva", "Verdana", "sans-serif"],
      },
      colors: {
        ink: "hsl(var(--ink))",
        paper: "hsl(var(--paper))",
        fog: "hsl(var(--fog))",
        accent: "hsl(var(--accent))",
        accent2: "hsl(var(--accent-2))",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(0,0,0,0)" },
          "50%": { boxShadow: "0 12px 40px rgba(56, 189, 248, 0.25)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        glow: "glow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
