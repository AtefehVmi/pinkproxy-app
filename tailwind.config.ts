import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        dmsans: ["var(--font-dmsans)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        dark: {
          100: "#141414",
          200: "#181818",
          300: "#232323",
          400: "#3A3A3A",
          500: "#3F3F3F",
          600: "#4F4F4F",
          700: "#8F8F8F",
          800: "#FFFFFF",
          900: "#4B2741",
        },
        deepPurple: "var(--color-deep-purple)",
        primary: "#FF31C5",
        grey: "#6F777A",
        active: "#F5F8F9",
        tertiary: "#E7EDEE",
        deepRed: "#5C0845",
        borderColor: "#DBE3E6",
        hero: "#FFE7F8",
      },
      maxWidth: { container: "1060px", 880: "880px" },
      boxShadow: {
        modalShadow: "0px 0px 40px 0px #00000033",
      },
      padding: {
        30: "30px",
      },
      margin: { 30: "30px" },
      gap: { 30: "30px" },
    },
  },
  plugins: [],
} satisfies Config;
