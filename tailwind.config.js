/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        paper: "hsl(var(--paper))",
        ink: "hsl(var(--ink))",
        muted: "hsl(var(--muted))",
        line: "hsl(var(--line))",
        accent: "hsl(var(--accent))",
        copper: "#b05b3b",
      },
      maxWidth: {
        shell: "1320px",
      },
      fontFamily: {
        sans: [
          '"Inter Variable"',
          "Inter",
          '"Noto Sans SC"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
        "serif-cn": ['"Noto Serif SC"', '"Songti SC"', "SimSun", "serif"],
      },
      letterSpacing: {
        label: "0.18em",
      },
    },
  },
  plugins: [],
};
