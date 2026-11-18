import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { InsightCard } from "@/components/insight-card";
import { featuredInsight, insightPosts } from "@/lib/insights";
import { canonicalLink, pageMeta } from "@/lib/seo";

const PATH = "/insights";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: pageMeta({
      title: "Insights | Mcube Venture",
      description:
        "Practical perspectives on product, go-to-market, fundraising and building from Nepal.",
      path: PATH,
    }),
    links: [canonicalLink(PATH)],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const [query, setQuery] = useState("");

  const posts = useMemo(() => {
    const indexed = insightPosts.map((post, index) => ({ post, index }));
    const q = query.trim().toLowerCase();
    if (!q) return indexed;
    return indexed.filter(({ post }) =>
      `${post.category} ${post.title} ${post.description}`.toLowerCase().includes(q),
    );
  }, [query]);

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
            {" "}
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
              <span className="tag coral">{featuredInsight.category}</span>
              <h2>{featuredInsight.title}</h2>
              <p>{featuredInsight.description}</p>
              <Link
                to="/insights/$slug"
                params={{ slug: featuredInsight.slug }}
                className="button button-navy"
              >
                Read the article →
              </Link>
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
              {posts.map(({ post, index }) => (
                <InsightCard key={post.slug} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty">No insights match your search.</div>
          )}
        </div>
      </section>
    </main>
  );
}
