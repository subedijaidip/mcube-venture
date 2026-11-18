import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  portfolioCriteria,
  portfolioFilters,
  portfolioItems,
  type PortfolioItem,
} from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      ...pageMeta({
        title: "Portfolio | Mcube Venture",
        description:
          "Problems worth solving. Ventures worth building. Explore the companies Mcube Venture is building from Nepal.",
      }),
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [filter, setFilter] = useState<(typeof portfolioFilters)[number]>("All");
  const items = useMemo(
    () => portfolioItems.filter((item) => filter === "All" || item.cat === filter),
    [filter],
  );

  return (
    <main>
      <section className="page-hero portfolio-hero">
        <div className="wrap">
          <span className="eyebrow">
            <span></span>Portfolio
          </span>
          <h1>
            Problems worth solving.
            <br />
            {" "}
            <em>Ventures worth building.</em>
          </h1>
          <p>
            We choose depth over volume and work closely with teams prepared to test, learn and
            build.
          </p>
        </div>
      </section>

      <section className="section portfolio-main">
        <div className="wrap">
          <div className="filter-row" role="tablist" aria-label="Portfolio filters">
            {portfolioFilters.map((label) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={filter === label}
                className={filter === label ? "selected" : undefined}
                onClick={() => setFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="portfolio-grid">
            {items.map((item) => (
              <PortfolioCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-philosophy">
        <div className="wrap">
          <span className="section-no">WHAT WE LOOK FOR</span>
          <h2>
            Depth over <em>volume.</em>
          </h2>
          <div className="criteria">
            {portfolioCriteria.map((c) => (
              <div key={c.no}>
                <b>{c.no}</b>
                <span>{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <article className={"portfolio-card" + (item.featured ? " featured" : "")}>
      <div className="portfolio-art">
        {item.featured ? <span className="pulse-ring" aria-hidden="true" /> : null}
        <span className="portfolio-art-icon" aria-hidden="true">
          {item.featured ? "♡" : "◎"}
        </span>
        <small>{item.featured ? "BUILT FOR NEPAL" : "OPEN OPPORTUNITY"}</small>
      </div>
      <div className="portfolio-copy">
        <div className="portfolio-tags">
          <span className={"tag" + (item.featured ? " coral" : "")}>{item.cat}</span>
          <span className="tag pale">{item.stage}</span>
        </div>
        <h2>{item.name}</h2>
        <p>{item.desc}</p>
        <div className="portfolio-meta">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <Link className="text-link dark" to="/contact">
          {item.featured ? "Explore the build story" : "Pitch your venture"} →
        </Link>
      </div>
    </article>
  );
}
