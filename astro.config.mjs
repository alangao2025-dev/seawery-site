import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/site.ts";

export default defineConfig({
  site: SITE.url,
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("/admin/") && !page.includes("/review/") && !page.includes("/internal/") && !page.includes("/404") })],
});
