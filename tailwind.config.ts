import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        action: {
          DEFAULT: "var(--action)",
          hover: "var(--action-hover)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        link: "var(--link)",
        soft: "var(--soft)",
        destructive: "var(--destructive)",
        success: "var(--success)",
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--link)",
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
        title: ["Inter Tight", "Inter", "Arial", "sans-serif"],
        headline: ["CS Rollent", "Georgia", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
