import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/service-landing";
import { launchGtmPage, serviceJsonLd } from "@/lib/service-pages";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/launch-gtm";

export const Route = createFileRoute("/launch-gtm")({
  head: () => ({
    meta: pageMeta({
      title: launchGtmPage.seo.title,
      description: launchGtmPage.seo.description,
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: serviceJsonLd(launchGtmPage) }],
  }),
  component: LaunchGtmPage,
});

function LaunchGtmPage() {
  return <ServiceLanding page={launchGtmPage} />;
}
