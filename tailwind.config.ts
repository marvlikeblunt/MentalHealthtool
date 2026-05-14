import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          dark: "#1a1a2e",
          darker: "#16213e",
        },
        agent: {
          bubble: "#2d6a6a",
          "bubble-light": "#3a8080",
        },
        user: {
          bubble: "#3a3a5c",
        },
        crisis: {
          high: "#c0392b",
          medium: "#e67e22",
        },
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "20px",
      },
      animation: {
        "fade-slide-up": "fadeSlideUp 0.3s ease-out",
        "bounce-dot": "bounceDot 1.4s infinite ease-in-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeSlideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bounceDot: {
          "0%, 80%, 100%": { transform: "scale(0)" },
          "40%": { transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
