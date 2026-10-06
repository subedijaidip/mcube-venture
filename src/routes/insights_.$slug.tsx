import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { InsightCard } from "@/components/insight-card";
import { RichText } from "@/components/rich-text";
import {
  CTA_LINK_LABEL,
  getInsight,
  insightPath,
  insightPosts,
  type Insight,
} from "@/lib/insights";
import { SITE, canonicalLink, getOgImageUrl, getSiteUrl, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/insights_/$slug")({
  loader: ({ params }) => {
    const post = getInsight(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) => {
    if (!post) return {};
    const path = insightPath(post.slug);
    return {
      meta: pageMeta({
        title: `${post.title} | ${SITE.name}`,
        description: post.description,
        socialTitle: post.title,
        path,
        ogType: "article",
      }),
      links: [canonicalLink(path)],
      scripts: [{ type: "application/ld+json", children: articleJsonLd(post) }],
    };
  },
  component: InsightArticlePage,
});

function articleJsonLd(post: Insight) {
  const organization = { "@type": "Organization", name: SITE.name, url: getSiteUrl() };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    articleSection: post.category,
    image: getOgImageUrl(),
    mainEntityOfPage: `${getSiteUrl()}${insightPath(post.slug)}`,
    author: organization,
    publisher: organization,
  });
}

function InsightArticlePage() {
  const post = Route.useLoaderData();
  const more = insightPosts
    .map((p, index) => ({ post: p, index }))
    .filter(({ post: p }) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <main>
      <section className="page-hero article-hero">
        <div className="wrap article-wrap">
          <Link to="/insights" className="article-back">
            ← All insights
          </Link>
          <span className="eyebrow">
            <span></span>
            {post.category}
          </span>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <small className="article-meta">{post.readTime}</small>
        </div>
      </section>

      <section className="section article-section">
        <div className="wrap article-wrap">
          <article className="article-body">
            <RichText blocks={post.body} />
          </article>
          <aside className="article-cta">
            <span className="section-no">Founder Sprint</span>
            <h2>{post.cta.heading}</h2>
            <p>{post.cta.text}</p>
            <Link to="/founder-sprint" className="button button-lime">
              {CTA_LINK_LABEL}
            </Link>
          </aside>
        </div>
      </section>

      <section className="section article-more">
        <div className="wrap">
          <div className="article-more-head">
            <h2>More insights</h2>
            <Link to="/insights" className="text-link dark">
              View all →
            </Link>
          </div>
          <div className="post-grid">
            {more.map(({ post: p, index }) => (
              <InsightCard key={p.slug} post={p} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
