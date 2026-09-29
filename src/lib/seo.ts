const FALLBACK_SITE_URL = "https://mcubeventure.com";

export const SITE = {
  name: "Mcube Venture",
  seoTitle: "Mcube Venture — Venture Studio & Investment Firm in Nepal",
  tagline: "Building Nepal's Next Generation of Founders.",
  mission:
    "Mcube Venture is a Nepal-based venture studio and investment firm that partners with bold founders from idea to scale. We combine operational support with patient capital to build companies that solve real problems in Nepal and beyond.",
  description:
    "Mcube Venture builds and invests in Nepal's boldest startups. Venture studio support, patient capital, and founder-first partnership from Kathmandu.",
} as const;

function trimOrigin(value: string): string {
  return value.trim().replace(/\/$/, "");
}

function httpsOrigin(hostOrUrl: string): string {
  const cleaned = hostOrUrl.trim().replace(/^https?:\/\//, "");
  return `https://${cleaned}`;
}

/** Canonical site origin used for absolute OG/Twitter image URLs. */
export function getSiteUrl(): string {
  const fromEnv = import.meta.env.VITE_SITE_URL;
  if (typeof fromEnv === "string" && fromEnv.trim()) {
    return trimOrigin(fromEnv);
  }

  // Available at SSR/build time on Vercel Functions.
  if (typeof process !== "undefined") {
    const prod = process.env["VERCEL_PROJECT_PRODUCTION_URL"];
    if (prod?.trim()) return httpsOrigin(prod);

    const preview = process.env["VERCEL_URL"];
    if (preview?.trim()) return httpsOrigin(preview);
  }

  return FALLBACK_SITE_URL;
}

export const OG_IMAGE_PATH = "/og.png";
export const OG_IMAGE_WIDTH = "726";
export const OG_IMAGE_HEIGHT = "393";

export function getOgImageUrl(): string {
  return `${getSiteUrl()}${OG_IMAGE_PATH}`;
}

/** Shared social / SEO meta for every page. */
export function pageMeta({
  title,
  description,
  socialTitle = title,
  path,
}: {
  title: string;
  description: string;
  socialTitle?: string;
  path?: string;
}) {
  const image = getOgImageUrl();

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: socialTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE.name },
    ...(path ? [{ property: "og:url", content: `${getSiteUrl()}${path}` }] : []),
    { property: "og:image", content: image },
    { property: "og:image:width", content: OG_IMAGE_WIDTH },
    { property: "og:image:height", content: OG_IMAGE_HEIGHT },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: socialTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export function canonicalLink(path: string) {
  return { rel: "canonical", href: `${getSiteUrl()}${path}` };
}
