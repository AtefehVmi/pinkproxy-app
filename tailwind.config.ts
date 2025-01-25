import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        deepPurple: "#280539",
        primary: "#FF31C5",
        grey: "#6F777A",
        active: "#F5F8F9",
      },
    },
  },
  plugins: [],
} satisfies Config;
