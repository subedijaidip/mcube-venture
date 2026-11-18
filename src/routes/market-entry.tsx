import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/service-landing";
import { marketEntryPage, serviceJsonLd } from "@/lib/service-pages";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/market-entry";

export const Route = createFileRoute("/market-entry")({
  head: () => ({
    meta: pageMeta({
      title: marketEntryPage.seo.title,
      description: marketEntryPage.seo.description,
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: serviceJsonLd(marketEntryPage) }],
  }),
  component: MarketEntryPage,
});

function MarketEntryPage() {
  return <ServiceLanding page={marketEntryPage} />;
}
