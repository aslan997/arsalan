import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        red: { DEFAULT: "#E8210A", bright: "#FF3520", dark: "#B01A08" },
        black: { DEFAULT: "#0E0C0B" },
        white: { DEFAULT: "#F5F0EB" },
      },
      fontFamily: {
        barlow: ["var(--font-barlow)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
