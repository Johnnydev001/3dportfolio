import { defineConfig } from "astro/config";
import react from "@astrojs/react";

import tailwind from "@astrojs/tailwind";
import AstroPWA from '@vite-pwa/astro'
import astroI18next from "astro-i18next";

export default defineConfig({
  integrations: [react(), tailwind(), AstroPWA(),
    astroI18next()]
});