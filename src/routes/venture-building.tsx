import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/service-landing";
import { serviceJsonLd, ventureBuildingPage } from "@/lib/service-pages";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/venture-building";

export const Route = createFileRoute("/venture-building")({
  head: () => ({
    meta: pageMeta({
      title: ventureBuildingPage.seo.title,
      description: ventureBuildingPage.seo.description,
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: serviceJsonLd(ventureBuildingPage) }],
  }),
  component: VentureBuildingPage,
});

function VentureBuildingPage() {
  return <ServiceLanding page={ventureBuildingPage} />;
}
