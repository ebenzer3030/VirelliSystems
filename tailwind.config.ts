import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Not named "base": that would make text-base set a colour as well as a size.
        canvas: "#F5F7FB",
        surface: "#FFFFFF",
        surfaceAlt: "#F1F4FA",
        hairline: "#DCE1EC",
        ink: "#0B1533",
        muted: "#4A5470",
        mutedDark: "#5F6982",
        accent: {
          DEFAULT: "#3D5CFF",
          bright: "#2C46DB",
          dim: "#C5D0FF",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(60% 60% at 70% 30%, rgba(61,92,255,0.12) 0%, rgba(61,92,255,0) 70%)",
      },
      keyframes: {
        waveform: {
          "0%, 100%": { transform: "scaleY(0.4)" },
          "50%": { transform: "scaleY(1)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        waveform: "waveform 1.1s ease-in-out infinite",
        rise: "rise 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
