import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";
import unocss from "@unocss/astro";

export default defineConfig({
  integrations: [svelte(), unocss({ injectReset: true })],
  output: "static",
  prefetch: true,
  devToolbar: { enabled: false },
});
