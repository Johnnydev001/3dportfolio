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
      theme_color: "#004aad",
      "theme-color": "#004aad",
      background_color: "#004aad",
      display: "fullscreen",
      orientation: "portrait",
      scope: "/",
      start_url: "/",
      description: "João Saraiva professional portfolio website.",
      display_override: ["window-controls-overlay"],
      icons: [
        {
          "src": "mask-icon.png",
          "sizes": "192x192",
          "type": "image/png",
          "purpose": "any maskable"
        },
        {
          "src": "favicon.ico",
          "sizes": "256x256",
          "type": "image/ico",
          "purpose": "any maskable"
        },
        {
          "src": "android-chrome-512x512.png",
          "sizes": "512x512",
          "type": "image/png",
          "purpose": "any maskable"
        }
      ],
    }),
    astroI18next({
      config: {
        defaultLocale: "en",
        locales: ["es", "pt"],
        routing: {
          prefixDefaultLocale: true
        }
      }
    }),
  ],
});
