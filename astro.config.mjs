import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/site.ts";

export default defineConfig({
  site: SITE.url,
  build: { format: "directory" },
  integrations: [
    sitemap({
      filter: (page) => !/\/(admin|review|internal)\//.test(page) && !page.includes("/404"),
      i18n: { defaultLocale: "en", locales: { en: "en", zh: "zh-CN" } },
    }),
  ],
});
