import { defineConfig } from "astro/config";
import react from "@astrojs/react";

import tailwind from "@astrojs/tailwind";
import AstroPWA from "@vite-pwa/astro";
import astroI18next from "astro-i18next";

export default defineConfig({
  integrations: [
    react(),
    tailwind(),
    AstroPWA({
      name: "João Saraiva",
      short_name: "João Saraiva",
      theme_color: "#ffffff",
      "theme-color": "#ffffff",
      background_color: "#ffffff",
      display: "fullscreen",
      orientation: "portrait",
      scope: "/",
      start_url: "/",
      description: "João Saraiva professional portfolio website.",
      display_override: ["window-controls-overlay"],
      icons: [
        {
          src: "favicon-16x16.png",
          sizes: "16x16",
          type: "image/png",
        },
        {
          src: "favicon-32x32.png",
          sizes: "32x32",
          type: "image/png",
        },
        {
          src: "icon-72x72.png",
          sizes: "72x72",
          type: "image/png",
        },

        {
          src: "android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "any",
        },
        {
          src: "android-chrome-512x512.png",
          sizes: "5512x512",
          type: "image/png",
          purpose: "any",
        },
      ],
    }),
    astroI18next(),
  ],
});
