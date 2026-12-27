import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0D1F17",
          deep: "#081310",
          light: "#15301F",
          mist: "#243B2C",
        },
        warm: {
          white: "#F8F5EC",
          paper: "#F1ECDF",
        },
        gold: {
          DEFAULT: "#B8935A",
          light: "#D4B483",
          dim: "#8A6F49",
        },
        ink: "#161512",
        sage: "#C9CFC6",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1440px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
