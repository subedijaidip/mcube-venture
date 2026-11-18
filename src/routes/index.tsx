import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { services, journeySteps, audiences } from "@/lib/content";
import { faqJsonLd, homeFaq } from "@/lib/faqs";
import { SPRINT_PRICE, priceFeatures, rs } from "@/lib/founder-sprint";
import { pageMeta, SITE } from "@/lib/seo";
import { FaqSection } from "@/components/faq-section";
import { ServiceIcon } from "@/components/service-icon";
import { JourneyArt } from "@/components/journey-art";

const HERO_IMAGE = "/hero.png";
const HERO_ART_STYLE = {
  backgroundImage: [
    "linear-gradient(105deg, #07152f 0%, rgba(7,21,47,0.94) 38%, rgba(7,21,47,0.35) 68%, rgba(7,21,47,0.55) 100%)",
    `url(${HERO_IMAGE})`,
  ].join(", "),
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
} as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...pageMeta({ title: SITE.seoTitle, description: SITE.description }),
    ],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(homeFaq) }],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <section className="hero">
        <div className="hero-art" style={HERO_ART_STYLE} aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span></span>Venture studio · Nepal
            </div>
            <h1>
              Ideas deserve
              <br />
              {" "}more than <em>advice.</em>
            </h1>
            <p>
              We work beside founders to validate the opportunity, build the product, take it to
              market and prepare the venture for investment.
            </p>
            <div className="actions">
              <Link className="button button-lime" to="/contact">
                Build with us →
              </Link>
              <Link className="text-link" to="/portfolio">
                Explore our work ›
              </Link>
            </div>
          </div>
          <aside className="hero-card glass reveal delay-2" aria-label="Our build path">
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
          </aside>
        </div>
        <div className="ticker" aria-hidden="true">
          <div>
            <span>VENTURE BUILDING ✦ PRODUCT STRATEGY ✦ GO-TO-MARKET ✦ FUNDRAISING ✦ MARKET ENTRY ✦ ADVISORY ✦&nbsp;</span>
            <span>VENTURE BUILDING ✦ PRODUCT STRATEGY ✦ GO-TO-MARKET ✦ FUNDRAISING ✦ MARKET ENTRY ✦ ADVISORY ✦&nbsp;</span>
          </div>
        </div>
      </section>

      <section className="section section-intro">
        <div className="wrap split-heading">
          <div>
            <span className="section-no">01 / THE GAP</span>
            <h2>
              A strong idea needs
              <br />
              {" "}a team around it.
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
                {" "}
                <em>Every critical stage.</em>
              </h2>
            </div>
            <p>Strategy, product, market and capital are connected. Our work is too.</p>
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

      <section className="section journey-section">
        <div className="wrap">
          <div className="journey-head">
            <span className="section-no">03 / PROCESS</span>
            <h2>
              Your venture journey
              <br />
              {" "}
              <em>begins with us.</em>
            </h2>
          </div>
          <ol className="journey-grid">
            {journeySteps.map((step, i) => (
              <li className={"journey-card" + (i % 2 ? " journey-card-flip" : "")} key={step.no}>
                <div className="journey-copy">
                  <h3>{step.name}</h3>
                  <p>{step.desc}</p>
                </div>
                <div className="journey-meta">
                  <span className="journey-no">{step.no}</span>
                  <JourneyArt id={step.art} />
                </div>
              </li>
            ))}
          </ol>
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
                  {" "}close to you.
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
                {" "}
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
            <Link className="button button-navy" to="/portfolio">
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
            {" "}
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
            {" "}idea <em>become?</em>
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

      <FaqSection content={homeFaq} />

      <section className="sprint-cta" aria-labelledby="sprint-cta-title">
        <div className="wrap sprint-cta-inner">
          <div className="sprint-cta-copy">
            <span className="sprint-cta-kicker">Founder Sprint · 21 days</span>
            <h2 id="sprint-cta-title">
              Get investor-ready in <em>21 days.</em>
            </h2>
            <p>
              An investor-ready pitch deck and a 90-day go-to-market plan, built with you, not for
              you. Only 5 founders per month.
            </p>
            <div className="sprint-cta-actions">
              <Link className="button button-navy" to="/founder-sprint">
                Book the Founder Sprint →
              </Link>
              <Link className="sprint-cta-link" to="/payments-and-refunds">
                Payment &amp; refund policy
              </Link>
            </div>
          </div>
          <div className="sprint-cta-card">
            <span className="sprint-cta-label">Complete Sprint</span>
            <div className="sprint-cta-price">
              <span>Rs</span>
              <strong>{SPRINT_PRICE.subtotal.toLocaleString("en-IN")}</strong>
            </div>
            <small>+ 13% VAT. Total {rs(SPRINT_PRICE.total)}</small>
            <ul>
              {priceFeatures.slice(0, 4).map((item) => (
                <li key={item}>
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
