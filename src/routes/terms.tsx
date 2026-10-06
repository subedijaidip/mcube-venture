import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { termsDoc } from "@/lib/legal";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/terms";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: pageMeta({ title: termsDoc.seoTitle, description: termsDoc.description, path: PATH }),
    links: [canonicalLink(PATH)],
  }),
  component: () => <LegalPage doc={termsDoc} />,
});
