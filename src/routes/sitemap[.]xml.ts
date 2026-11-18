import { createFileRoute } from "@tanstack/react-router";
import { allInsights, insightPath } from "@/lib/insights";
import { getSiteUrl } from "@/lib/seo";

const STATIC_PATHS = [
  "/",
  "/about",
  "/services",
  "/venture-building",
  "/launch-gtm",
  "/venture-deals",
  "/market-entry",
  "/investment-strategy",
  "/mentorship-advisory",
  "/portfolio",
  "/insights",
  "/founder-sprint",
  "/payments-and-refunds",
  "/contact",
  "/terms",
  "/privacy",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const origin = getSiteUrl();
        const paths = [...STATIC_PATHS, ...allInsights.map((post) => insightPath(post.slug))];
        const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
