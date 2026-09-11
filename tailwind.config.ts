import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#102D25",
        charcoal: "#101614",
        champagne: "#C9A96E",
        ivory: "#F5F1E8",
        sage: "#B8C8BD"
      },
      boxShadow: {
        luxury: "0 25px 80px rgba(0,0,0,.16)"
      }
    }
  },
  plugins: []
};

export default config;