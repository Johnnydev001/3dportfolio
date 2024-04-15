/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    screens: {
      sm: "200px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      keyframes: {
        fadeIn: {
          "0%": { filter: "blur(15px)", opacity: "0" },
          "100%": { filter: "none", opacity: "1" },
        },
      },
      animation: {
        blur: "fade-in 2s ease 1s forwards",
      },
    },
  },
};
