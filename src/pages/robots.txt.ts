import { SITE } from "../site";
export const GET = () =>
  new Response(
    (SITE.indexable ? "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n" : "User-agent: *\nDisallow: /\n") +
      `\nSitemap: ${new URL("/sitemap-index.xml", SITE.url).href}\n`,
    { headers: { "content-type": "text/plain; charset=utf-8" } }
  );
