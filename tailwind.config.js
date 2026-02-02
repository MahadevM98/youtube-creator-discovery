/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        surface: "#F8FAFC", // Slate 50
        border: "#E2E8F0",  // Slate 200
        primary: "#2563EB", // Blue 600
        secondary: "#0F172A", // Slate 900
        muted: "#64748B",   // Slate 500
        accent: "#2563EB",  // Mapping accent to primary for compatibility
        foreground: "#0F172A",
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
    },
  },
  plugins: [],
}
