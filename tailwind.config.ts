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
          primary: "#0e0e0e",
          secondary: "#1a1a1a",
        },
        ink: {
          primary: "#f5f5f2",
          muted: "#9a9a95",
        },
        accent: {
          DEFAULT: "#c9a15a",
          hover: "#ddb877",
        },
        border: {
          DEFAULT: "#2a2a2a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      spacing: {
        "section-desktop": "140px",
        "section-mobile": "64px",
      },
      maxWidth: {
        container: "1400px",
      },
      fontSize: {
        "display-sm": ["3rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["7.5rem", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
