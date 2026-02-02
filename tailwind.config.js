/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC", // Slate 50 - Light Mode Base
        surface: "#FFFFFF",    // White - Card Background
        border: "#E2E8F0",     // Slate 200 - Borders
        primary: "#F97316",    // Sunset Orange (Kept as accent)
        secondary: "#334155",  // Slate 700 - Secondary text
        muted: "#64748B",      // Slate 500 - Muted text
        accent: "#F97316",
        foreground: "#0F172A", // Slate 900 - Main text color
        "deep-violet": "#2E1065", // Kept for branding accents if needed
        "cyber-teal": "#0D9488",  // Kept for branding accents if needed
        "sunset-orange": "#F97316",
        "glass-border": "#E2E8F0", // Re-mapped to solid light border
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
        xl: "1rem",
        '2xl': "1.5rem",
      },
      backgroundImage: {
        'mesh-gradient': 'none', // Removed dark gradient
      }
    },
  },
  plugins: [],
}
