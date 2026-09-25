import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { featuredInsight, insightPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      ...pageMeta({
        title: "Insights | Mcube Venture",
        description:
          "Practical perspectives on product, go-to-market, fundraising and building from Nepal.",
      }),
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return insightPosts;
    return insightPosts.filter((p) =>
      `${p.category} ${p.title} ${p.readTime}`.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <main>
      <section className="page-hero insights-hero">
        <div className="wrap">
          <span className="eyebrow">
            <span></span>Insights
          </span>
          <h1>
            Useful thinking for
            <br />
            <em>people building.</em>
          </h1>
          <p>Practical perspectives on product, go-to-market, fundraising and building from Nepal.</p>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search insights..."
              aria-label="Search insights"
            />
          </label>
        </div>
      </section>

      <section className="section insights-main">
        <div className="wrap">
          <article className="featured-post">
            <div>
              <span className="tag coral">{featuredInsight.tag}</span>
              <h2>{featuredInsight.title}</h2>
              <p>{featuredInsight.summary}</p>
              <button
                type="button"
                className="button button-navy"
                onClick={() => setModalOpen(true)}
              >
                Read the article →
              </button>
            </div>
            <div className="featured-graphic" aria-hidden="true">
              <span>IDEA</span>
              <span>→</span>
              <span>EVIDENCE</span>
              <span>→</span>
              <span>VENTURE</span>
            </div>
          </article>

          {posts.length ? (
            <div className="post-grid">
              {posts.map((post, i) => (
                <article
                  key={post.title}
                  className="post-card"
                  onClick={() => setModalOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setModalOpen(true);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div className={`post-art art-${i}`}>
                    <span>0{i + 1}</span>
                  </div>
                  <span className="post-cat">{post.category}</span>
                  <h3>{post.title}</h3>
                  <div>
                    <small>{post.readTime}</small>
                    <span aria-hidden="true">→</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">No insights match your search.</div>
          )}
        </div>
      </section>

      {modalOpen ? (
        <div
          className="modal open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal-box">
            <button
              type="button"
              className="modal-close"
              aria-label="Close article"
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>
            <span className="tag coral">{featuredInsight.tag}</span>
            <h2 id="insight-modal-title">{featuredInsight.title}</h2>
            {featuredInsight.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      ) : null}
    </main>
  );
}
