import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/service-landing";
import { serviceJsonLd, ventureDealsPage } from "@/lib/service-pages";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/venture-deals";

export const Route = createFileRoute("/venture-deals")({
  head: () => ({
    meta: pageMeta({
      title: ventureDealsPage.seo.title,
      description: ventureDealsPage.seo.description,
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: serviceJsonLd(ventureDealsPage) }],
  }),
  component: VentureDealsPage,
});

function VentureDealsPage() {
  return <ServiceLanding page={ventureDealsPage} />;
}
