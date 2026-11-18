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
            {" "}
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

      <section className="section services-archive-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-no">01 / CAPABILITIES</span>
              <h2>
                Choose the work
                <br />
                {" "}
                <em>you need now.</em>
              </h2>
            </div>
            <p>Six focused engagements. Pick one and go deeper.</p>
          </div>

          <div className="services-archive-grid">
            {services.map((s, i) => (
              <Link to={s.href} key={s.name} className="services-archive-card">
                <div className="services-archive-top">
                  <span className="services-archive-num">0{i + 1}</span>
                  <ServiceIcon id={s.icon} size={24} />
                </div>
                <h2>{s.name}</h2>
                <p className="services-archive-detail">{s.detail}</p>
                <p className="services-archive-summary">{s.summary}</p>
                <ul className="services-archive-bullets">
                  {s.bullets.slice(0, 3).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <span className="services-archive-cta">
                  Explore {s.name}
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section engagement">
        <div className="wrap">
          <span className="section-no">ENGAGEMENT MODELS</span>
          <h2>
            Different ventures need
            <br />
            {" "}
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
