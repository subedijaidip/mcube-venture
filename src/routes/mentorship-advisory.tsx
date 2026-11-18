import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/service-landing";
import { mentorshipAdvisoryPage, serviceJsonLd } from "@/lib/service-pages";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/mentorship-advisory";

export const Route = createFileRoute("/mentorship-advisory")({
  head: () => ({
    meta: pageMeta({
      title: mentorshipAdvisoryPage.seo.title,
      description: mentorshipAdvisoryPage.seo.description,
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: serviceJsonLd(mentorshipAdvisoryPage) }],
  }),
  component: MentorshipAdvisoryPage,
});

function MentorshipAdvisoryPage() {
  return <ServiceLanding page={mentorshipAdvisoryPage} />;
}
