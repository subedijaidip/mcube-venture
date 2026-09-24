import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/mcube-hero.png.asset.json";
import { services, processSteps, audiences } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mcube Venture | Venture Studio in Nepal" },
      {
        name: "description",
        content:
          "We work beside founders to validate the opportunity, build the product, take it to market and prepare the venture for investment from Nepal.",
      },
      { property: "og:title", content: "Mcube Venture | Venture Studio in Nepal" },
      {
        property: "og:description",
        content:
          "We work beside founders to validate the opportunity, build the product, take it to market and prepare the venture for investment from Nepal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <section className="hero">
        <div
          className="hero-art"
          style={{ ["--hero-img" as string]: `url('${heroAsset.url}')` }}
        ></div>
        <div className="hero-grid"></div>
        <div className="wrap hero-inner">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span></span>Venture studio · Nepal
            </div>
            <h1>
              Ideas deserve
              <br />
              more than <em>advice.</em>
            </h1>
            <p>
              We work beside founders to validate the opportunity, build the product, take it to
              market and prepare the venture for investment.
            </p>
            <div className="actions">
              <Link className="button button-lime" to="/contact">
                Build with us →
              </Link>
              <Link className="text-link" to="/about">
                Who we are ›
              </Link>
            </div>
          </div>
          <div className="hero-card glass reveal delay-2">
            <span>OUR BUILD PATH</span>
            <ol>
              <li>
                <b>01</b> Validate
              </li>
              <li>
                <b>02</b> Build
              </li>
              <li>
                <b>03</b> Launch
              </li>
              <li>
                <b>04</b> Grow
              </li>
              <li>
                <b>05</b> Raise
              </li>
            </ol>
            <div className="hero-card-foot">
              <span className="live-dot"></span>Currently building in health-tech
            </div>
          </div>
        </div>
        <div className="ticker">
          <div>
            VENTURE BUILDING ✦ PRODUCT STRATEGY ✦ GO-TO-MARKET ✦ FUNDRAISING ✦ MARKET ENTRY ✦
            ADVISORY ✦ VENTURE BUILDING ✦ PRODUCT STRATEGY ✦ GO-TO-MARKET ✦ FUNDRAISING ✦ MARKET
            ENTRY ✦ ADVISORY ✦
          </div>
        </div>
      </section>

      <section className="section section-intro">
        <div className="wrap split-heading">
          <div>
            <span className="section-no">01 / THE GAP</span>
            <h2>
              A strong idea needs
              <br />a team around it.
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              Between the first spark and a venture that customers use, teams join and investors
              understand, there are hundreds of decisions.
            </p>
            <p>We help founders make those decisions and turn them into progress.</p>
            <Link className="text-link dark" to="/services">
              See how we work →
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-no">02 / CAPABILITIES</span>
              <h2>
                One partner.
                <br />
                <em>Every critical stage.</em>
              </h2>
            </div>
            <p>Strategy, product, market and capital are connected. Our work is too.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <Link to="/services" key={s.name} className="service-card">
                <div className="service-top">
                  <span>0{i + 1}</span>
                  <i className="icon">{s.icon}</i>
                </div>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <span className="card-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="wrap">
          <div className="section-head light">
            <div>
              <span className="section-no">03 / PROCESS</span>
              <h2>
                We don’t stand
                <br />
                on the sidelines.
              </h2>
            </div>
            <p>Our model is collaborative, focused and built around action.</p>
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

      <section className="section momions-section">
        <div className="wrap momions-grid">
          <div className="momions-visual">
            <div className="momions-orbit orbit-one"></div>
            <div className="momions-orbit orbit-two"></div>
            <div className="phone">
              <div className="phone-top"></div>
              <div className="phone-screen">
                <span className="icon">♡</span>
                <small>MOMIONS</small>
                <strong>
                  Care that stays
                  <br />
                  close to you.
                </strong>
                <div className="week-card">
                  <span>YOUR JOURNEY</span>
                  <b>Week 24</b>
                  <div className="bar">
                    <i></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="float-card">
              <span className="icon">✚</span>
              <span>
                Maternal care
                <br />
                <b>made clearer</b>
              </span>
            </div>
          </div>
          <div className="momions-copy">
            <span className="tag coral">BUILT WITH US · LAUNCHING SOON</span>
            <h2>
              Meet <em>Momions.</em>
            </h2>
            <p className="lead">Better support for motherhood, from pregnancy onward.</p>
            <p>
              Momions is a maternal health-tech venture designed around the realities of mothers
              and families in Nepal, bringing timely guidance, personal tracking and pathways to
              support into one thoughtful experience.
            </p>
            <div className="involvement">
              <span>Venture strategy</span>
              <span>Product</span>
              <span>Brand</span>
              <span>Go-to-market</span>
            </div>
            <Link className="button button-navy" to="/about">
              Discover Momions →
            </Link>
          </div>
        </div>
      </section>

      <section className="section audience-section">
        <div className="wrap">
          <span className="section-no">05 / WHO WE WORK WITH</span>
          <h2>
            For people ready to
            <br />
            <em>move the idea forward.</em>
          </h2>
          <div className="audience-grid">
            {audiences.map((a) => (
              <div className="audience-card" key={a.no}>
                <span>{a.no}</span>
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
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
            What could your
            <br />
            idea <em>become?</em>
          </h2>
          <p>
            Tell us what you are building, what you have learned and where you need support.
          </p>
          <Link className="button button-lime" to="/contact">
            Share your idea →
          </Link>
          <small>Early conversations are treated with discretion.</small>
        </div>
      </section>
    </main>
  );
}
