import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#18121e",
          surface: "#211829",
          input: "#120d18",
          line: "#3a2d46",
          pink: "#E41679",
          "pink-hover": "#c40f68",
          "pink-light": "#ff4fa0",
          text: "#f6f1f8",
          muted: "#b9aec3",
          error: "#ff8fb8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-montserrat)", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
