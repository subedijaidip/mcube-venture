import { Link } from "@tanstack/react-router";
import type { Insight } from "@/lib/insights";

export function InsightCard({ post, index }: { post: Insight; index: number }) {
  return (
    <Link to="/insights/$slug" params={{ slug: post.slug }} className="post-card">
      <div className={`post-art art-${index % 6}`}>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <span className="post-cat">{post.category}</span>
      <h3>{post.title}</h3>
      <div>
        <small>{post.readTime}</small>
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}
