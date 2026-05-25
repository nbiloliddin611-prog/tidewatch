import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-lato)", "Lato", "system-ui", "sans-serif"],
        serif: ["var(--font-cinzel)", "Cinzel", "serif"],
      },
      colors: {
        "ocean-deep": "var(--ocean-deep)",
        "ocean-mid": "var(--ocean-mid)",
        "ocean-surface": "var(--ocean-surface)",
        "ocean-light": "var(--ocean-light)",
        "ocean-pale": "var(--ocean-pale)",
        "ocean-mist": "var(--ocean-mist)",
        gold: "var(--gold)",
        "gold-light": "var(--gold-light)",
        "gold-pale": "var(--gold-pale)",
        "gold-dark": "var(--gold-dark)",
        foam: "var(--foam)",
        slate: "var(--slate)",
        "slate-light": "var(--slate-light)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
      },
      boxShadow: {
        card: "var(--card-shadow)",
        "card-hover": "var(--card-shadow-hover)",
      },
    },
  },
  plugins: [],
}

export default config
