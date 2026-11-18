import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { ServiceIcon } from "@/components/service-icon";
import { FunnelVisual, PortfolioVisual } from "@/components/service-visuals";
import type { ServiceHeading, ServicePageContent, ServiceProofCta } from "@/lib/service-pages";

function Heading({ before, em, after }: ServiceHeading) {
  return (
    <>
      {before} <em>{em}</em>
      {after}
    </>
  );
}

function ProofCta({ cta }: { cta: ServiceProofCta }) {
  if (cta.to === "/insights/$slug") {
    return (
      <Link className="svc-proof-cta" to="/insights/$slug" params={{ slug: cta.slug }}>
        {cta.label} →
      </Link>
    );
  }

  return (
    <Link className="svc-proof-cta" to={cta.to}>
      {cta.label} →
    </Link>
  );
}

export function ServiceLanding({ page }: { page: ServicePageContent }) {
  const marquee = [...page.marquee, ...page.marquee];

  return (
    <main className="svc-page">
      <section className="page-hero svc-hero">
        <div className="wrap svc-hero-grid">
          <div className="svc-hero-copy">
            <span className="eyebrow">
              <span></span>
              {page.number} · {page.name}
            </span>
            <h1>
              {page.hero.line1}
              <br />
              {" "}
              {page.hero.line2Before} <em>{page.hero.em}</em>
            </h1>
            <p>{page.hero.lede}</p>
            <div className="svc-actions">
              <Link className="button button-lime" to={page.hero.primaryCta.to}>
                {page.hero.primaryCta.label} →
              </Link>
              <a className="button button-ghost" href="#process">
                See how we work
              </a>
            </div>
            <dl className="svc-stats">
              {page.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="svc-stat-value">
                    {stat.value}
                    <span>{stat.unit}</span>
                  </dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          {page.visual === "funnel" ? (
            <FunnelVisual floats={page.floats} />
          ) : (
            <PortfolioVisual floats={page.floats} />
          )}
        </div>
      </section>

      <div className="svc-marquee" aria-hidden="true">
        <div className="svc-marquee-track">
          {marquee.map((item, i) => (
            <span key={`${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="section svc-gap">
        <div className="wrap split-heading">
          <div>
            <span className="section-no">01 / THE GAP</span>
            <h2>
              <Heading {...page.gap.title} />
            </h2>
          </div>
          <div className="intro-copy">
            {page.gap.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a className="text-link dark" href="#what">
              See what we do →
            </a>
          </div>
        </div>
      </section>

      <section className="section svc-what" id="what">
        <div className="wrap svc-what-grid">
          <div className="svc-what-copy">
            <div className="svc-what-icon">
              <ServiceIcon id={page.icon} size={28} />
            </div>
            <span className="section-no">{page.number}</span>
            <h2>{page.name}</h2>
            <p className="svc-tagline">{page.what.tagline}</p>
            <p>{page.what.desc}</p>
          </div>
          <div>
            <span className="section-no">WHAT'S INCLUDED</span>
            <ul className="svc-checklist">
              {page.what.includes.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section svc-process" id="process">
        <div className="wrap">
          <div className="svc-process-head">
            <div>
              <span className="section-no">03 / HOW WE WORK</span>
              <h2>
                <Heading {...page.process.title} />
              </h2>
            </div>
            <p>{page.process.intro}</p>
          </div>
          <div className="svc-process-grid">
            {page.process.steps.map((step) => (
              <article key={step.no} className="svc-process-card">
                <span className="svc-process-num">{step.no}</span>
                <h3>{step.name}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
          <div className="svc-timeline">
            <p>
              <strong>Typical engagement:</strong> {page.process.timeline}
            </p>
            <span className="svc-badge">
              <Check size={14} strokeWidth={3} aria-hidden="true" />
              {page.process.badge}
            </span>
          </div>
        </div>
      </section>

      <section className="section svc-proof">
        <div className="wrap">
          <div className="svc-proof-head">
            <div>
              <span className="section-no">04 / PROOF</span>
              <h2>
                <Heading {...page.proof.title} />
              </h2>
            </div>
            <p>{page.proof.intro}</p>
          </div>
          <div className="svc-proof-grid">
            <article className="svc-proof-card">
              <span className="svc-badge svc-badge-on-navy">{page.proof.featured.badge}</span>
              <h3>
                <Heading {...page.proof.featured.title} />
              </h3>
              <p>{page.proof.featured.text}</p>
              <ul className="svc-tags">
                {page.proof.featured.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {page.proof.featured.cta ? <ProofCta cta={page.proof.featured.cta} /> : null}
            </article>
            <div className="svc-proof-stats">
              {page.proof.stats.map((stat, i) => (
                <div key={stat.label} className={i === 1 ? "svc-proof-stat dark" : "svc-proof-stat"}>
                  <div className="svc-stat-value">
                    {stat.value}
                    <span>{stat.unit}</span>
                  </div>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="wrap cta-inner">
          <h2>
            <Heading {...page.cta.title} />
          </h2>
          <p>{page.cta.text}</p>
          <div className="svc-actions svc-actions-center">
            <Link className="button button-lime" to={page.cta.primary.to}>
              {page.cta.primary.label} →
            </Link>
            <Link className="button button-ghost" to={page.cta.secondary.to}>
              {page.cta.secondary.label}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
