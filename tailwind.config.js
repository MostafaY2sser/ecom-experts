import type { Config } from "tailwindcss";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4E2FD2",
        secondary: "#EDF4FF",

        text: {
          primary: "#1F1F1F",
          secondary: "#484848",
        },

        border: "#D9E3F7",

        success: "#00B67A",

        danger: "#F04438",
      },
    },
  },
  plugins: [],
} satisfies Config;