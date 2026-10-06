import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A1B1F",
        body: "#4B4F5C",
        secondary: "#6B6F7B",
        accent: "#7c6cad",
        background: "#f5f5f5",
        surface: "#ffffff",
      },
      fontFamily: {
        body: ['"DM Sans"', "system-ui", "sans-serif"],
        thicccboi: ['"THICCCBOI"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1920px",
      },
    },
  },
  plugins: [],
};
export default config;
