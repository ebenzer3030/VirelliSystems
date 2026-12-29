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
        canvas: "#26282C",
        stage: "#2F3238",
        surface: "#33363D",
        surfaceAlt: "#2D3035",
        hairline: "#474B54",
        // Lines on the lighter grey sections
        grid: "#4D515B",
        // Text
        ink: "#F4F5F7",
        muted: "#C2C6CF",
        mutedDark: "#A6ABB6",
        // Darkest band, and text on white buttons
        deep: "#17181B",
        navy: "#0B1533",
        accent: {
          DEFAULT: "#3D5CFF",
          bright: "#A3B4FF",
          hover: "#2C46DB",
          dim: "#C5D0FF",
        },
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "sans-serif"],
        body: ["var(--font-grotesk)", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};

export default config;
