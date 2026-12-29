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
        canvas: "#FFFFFF",
        stage: "#E6E8ED",
        surface: "#FFFFFF",
        surfaceAlt: "#F2F3F5",
        hairline: "#DFE2E8",
        // Lines on the grey sections
        grid: "#CDD1DA",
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
