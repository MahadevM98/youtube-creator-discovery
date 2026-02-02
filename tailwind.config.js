/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0E14", // Dark Mode Base
        surface: "rgba(255, 255, 255, 0.05)",
        border: "rgba(255, 255, 255, 0.1)",
        primary: "#F97316", // Sunset Orange
        secondary: "#F8FAFC", // Light text for dark mode
        muted: "#94A3B8",   // Slate 400
        accent: "#F97316",
        foreground: "#F8FAFC",
        "deep-violet": "#2E1065",
        "cyber-teal": "#0D9488",
        "sunset-orange": "#F97316",
        "glass-border": "rgba(255, 255, 255, 0.1)",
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
        'mesh-gradient': 'radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%)',
      }
    },
  },
  plugins: [],
}
