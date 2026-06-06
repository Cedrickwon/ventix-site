import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: "#28352c",
        moss: "#66715a",
        stone: "#f4f2ee",
        clay: "#b16f4a",
        ink: "#171816"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(25, 28, 23, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
