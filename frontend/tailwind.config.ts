import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        subtle: "var(--subtle)",
        border: "var(--border)",
        brand: {
          DEFAULT: "var(--brand)",
          hover: "var(--brand-hover)",
          muted: "var(--brand-muted)",
          foreground: "var(--brand-foreground)",
        },
        chrome: "var(--chrome)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          muted: "var(--accent-muted)",
          foreground: "var(--accent-foreground)",
        },
        status: {
          success: {
            bg: "var(--status-success-bg)",
            fg: "var(--status-success-fg)",
            text: "var(--status-success-fg)",
          },
          warning: {
            bg: "var(--status-warning-bg)",
            fg: "var(--status-warning-fg)",
            text: "var(--status-warning-fg)",
          },
          error: {
            bg: "var(--status-error-bg)",
            fg: "var(--status-error-fg)",
            text: "var(--status-error-fg)",
          },
          info: {
            bg: "var(--status-info-bg)",
            fg: "var(--status-info-fg)",
            text: "var(--status-info-fg)",
          },
        },
      },
      fontFamily: {
        sans: [
          "var(--font-google-sans)",
          '"Google Sans"',
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "var(--font-google-sans-code)",
          '"Google Sans Code"',
          "ui-monospace",
          "monospace",
        ],
      },
      borderRadius: {
        control: "var(--radius-control)",
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
      },
      transitionTimingFunction: {
        brand: "var(--ease-out)",
      },
    },
  },
  plugins: [],
};

export default config;
