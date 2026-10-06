import { createFileRoute } from "@tanstack/react-router";
import { FaqSection } from "@/components/faq-section";
import { faqJsonLd, paymentsFaq } from "@/lib/faqs";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/payments-and-refunds";

export const Route = createFileRoute("/payments-and-refunds")({
  head: () => ({
    meta: pageMeta({
      title: "Payment & Refunds | Mcube Venture",
      description:
        "Founder Sprint pricing, payment methods, VAT invoices, and the refund policy. Rs 24,976 + 13% VAT, paid upfront. Full refund within 24 hours of the first session.",
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(paymentsFaq) }],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  const { title } = paymentsFaq;
  return (
    <main>
      <section className="page-hero legal-hero">
        <div className="wrap">
          <span className="eyebrow">
            <span></span>
            {paymentsFaq.eyebrow}
          </span>
          <h1>
            {title.before}
            <em>{title.em}</em>
            {title.after}
          </h1>
          <p>{paymentsFaq.intro}</p>
        </div>
      </section>
      <FaqSection content={paymentsFaq} showHead={false} />
    </main>
  );
}
