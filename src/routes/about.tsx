import { createFileRoute, Link } from "@tanstack/react-router";
import { processSteps, values, whyNepal } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Mcube Venture" },
      {
        name: "description",
        content:
          "Mcube Venture is a venture studio in Nepal. Operators, not observers — we build ventures beside founders for markets that matter.",
      },
      { property: "og:title", content: "About | Mcube Venture" },
      {
        property: "og:description",
        content:
          "Mcube Venture is a venture studio in Nepal. Operators, not observers — we build ventures beside founders for markets that matter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">
            <span></span>About
          </span>
          <h1>
            We build ventures,
            <br />
            <em>not just decks.</em>
          </h1>
          <p>
            Mcube Venture is a venture studio working from Kathmandu. We bring capital, operators
            and experience together around committed founders and real problems.
          </p>
        </div>
      </section>

      <section className="section section-intro">
        <div className="wrap split-heading">
          <div>
            <span className="section-no">01 / WHO WE ARE</span>
            <h2>
              A studio for the
              <br />
              <em>long game.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              Mcube Venture exists to close the gap between ambition and execution. We are a
              small team of operators, builders and investors who take the same risks our founders
              take — beside them, not behind them.
            </p>
            <p>
              We are selective about what we build and stubborn about seeing it through. From the
              first customer conversation to the first institutional cheque, we stay in the work.
            </p>
            <Link className="text-link dark" to="/services">
              See how we work →
            </Link>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="section-no">02 / HOW WE WORK</span>
              <h2>
                The path from idea
                <br />
                <em>to venture.</em>
              </h2>
            </div>
            <p>One repeatable path, adapted to each venture and founder.</p>
          </div>
          <div className="process-line">
            {processSteps.map((step) => (
              <div className="process-step" key={step.no}>
                <span>{step.no}</span>
                <div className="process-dot"></div>
                <h3>{step.name}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="wrap why-grid">
          <div>
            <span className="section-no">03 / WHY NEPAL</span>
            <h2>
              Built from Nepal,
              <br />
              <em>for markets that matter.</em>
            </h2>
          </div>
          <div>
            {whyNepal.map((item) => (
              <div className="why-item" key={item.no}>
                <b>{item.no}</b>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section audience-section">
        <div className="wrap">
          <span className="section-no">04 / WHAT WE BELIEVE</span>
          <h2>
            Principles we
            <br />
            <em>hold the line on.</em>
          </h2>
          <div className="audience-grid">
            {values.map((v) => (
              <div className="audience-card" key={v.no}>
                <span>{v.no}</span>
                <h3>{v.name}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="wrap cta-inner">
          <span className="orb"></span>
          <span className="eyebrow">
            <span></span>Your next move
          </span>
          <h2>
            Build with a team
            <br />
            that <em>stays.</em>
          </h2>
          <p>
            If you are ready to move an idea forward, we would like to hear where you are
            starting from.
          </p>
          <Link className="button button-lime" to="/contact">
            Start a conversation →
          </Link>
          <small>Early conversations are treated with discretion.</small>
        </div>
      </section>
    </main>
  );
}
