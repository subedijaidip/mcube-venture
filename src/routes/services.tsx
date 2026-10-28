import { createFileRoute, Link } from "@tanstack/react-router";
import { services, engagementModels } from "@/lib/content";
import { faqJsonLd, servicesFaq } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";
import { FaqSection } from "@/components/faq-section";
import { ServiceIcon } from "@/components/service-icon";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      ...pageMeta({
        title: "Services | Mcube Venture",
        description:
          "Venture building, launch and go-to-market, venture deals, market entry, investment strategy and advisory — all from one partner in Nepal.",
      }),
    ],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(servicesFaq) }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">
            <span></span>Services
          </span>
          <h1>
            Built around the
            <br />
            <em>journey of a venture.</em>
          </h1>
          <p>
            From critical assumptions to market launch and capital conversations, we bring the
            strategy and support founders need to move.
          </p>
          <Link to="/contact" className="button button-lime">
            Discuss your venture →
          </Link>
        </div>
      </section>

      <section className="section service-detail-section">
        <div className="wrap service-detail-list">
          {services.map((s, i) => (
            <article className="service-detail" key={s.name}>
              <div className="detail-number">0{i + 1}</div>
              <div className="detail-copy">
                <ServiceIcon id={s.icon} className="service-icon service-icon-lg" size={28} />
                <h2>{s.name}</h2>
                <h3>{s.detail}</h3>
                <p>{s.summary}</p>
                {s.href !== "/services" ? (
                  <Link className="text-link dark" to={s.href}>
                    Explore {s.name} →
                  </Link>
                ) : null}
              </div>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="engagement">
        <div className="wrap">
          <span className="section-no">ENGAGEMENT MODELS</span>
          <h2>
            Different ventures need
            <br />
            <em>different partnerships.</em>
          </h2>
          <div className="engagement-grid">
            {engagementModels.map((m) => (
              <div key={m.no}>
                <span>{m.no}</span>
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection content={servicesFaq} />
    </main>
  );
}
