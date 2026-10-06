import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { privacyDoc } from "@/lib/legal";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/privacy";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta({ title: privacyDoc.seoTitle, description: privacyDoc.description, path: PATH }),
    links: [canonicalLink(PATH)],
  }),
  component: () => <LegalPage doc={privacyDoc} />,
});
