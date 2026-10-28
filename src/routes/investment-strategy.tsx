import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/service-landing";
import { investmentStrategyPage, serviceJsonLd } from "@/lib/service-pages";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/investment-strategy";

export const Route = createFileRoute("/investment-strategy")({
  head: () => ({
    meta: pageMeta({
      title: investmentStrategyPage.seo.title,
      description: investmentStrategyPage.seo.description,
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: serviceJsonLd(investmentStrategyPage) }],
  }),
  component: InvestmentStrategyPage,
});

function InvestmentStrategyPage() {
  return <ServiceLanding page={investmentStrategyPage} />;
}
