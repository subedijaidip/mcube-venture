import { createFileRoute, Link } from "@tanstack/react-router";
import { services, engagementModels } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Mcube Venture" },
      {
        name: "description",
        content:
          "Venture building, launch and go-to-market, venture deals, market entry, investment strategy and advisory — all from one partner in Nepal.",
      },
      { property: "og:title", content: "Services | Mcube Venture" },
      {
        property: "og:description",
        content:
          "Venture building, launch and go-to-market, venture deals, market entry, investment strategy and advisory — all from one partner in Nepal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main>
      <div className="page-hero">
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
      </div>

      <section className="section service-detail-section">
        <div className="wrap service-detail-list">
          {services.map((s, i) => (
            <article className="service-detail" key={s.name}>
              <div className="detail-number">0{i + 1}</div>
              <div className="detail-copy">
                <i className="icon">{s.icon}</i>
                <h2>{s.name}</h2>
                <h3>{s.detail}</h3>
                <p>{s.summary}</p>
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
    </main>
  );
}
