import { defineConfig } from "astro/config";
import react from "@astrojs/react";

import tailwind from "@astrojs/tailwind";
import AstroPWA from '@vite-pwa/astro'
export default defineConfig({
  integrations: [react(), tailwind(), AstroPWA()]
});