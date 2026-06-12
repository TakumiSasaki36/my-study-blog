import "./RelatedPosts.css";
import type { RelatedPostsProps } from "./types";
import { getRelatedPosts } from "../../model/related";
import { RelatedPostCard } from "./related-posts-card/RelatedPostsCard";

export function RelatedPosts({ currentPost, allPosts, limit = 6 }: RelatedPostsProps) {
    const related = getRelatedPosts(currentPost, allPosts, limit);

    if (related.length === 0) return null;

    return (
        <section className="related-posts" aria-label="Related posts">
        <div className="related-posts__header">
            <h3 className="related-posts__title">Related Posts</h3>
            <p className="related-posts__subtitle">同じ分類・タグから関連記事を表示しています。</p>
        </div>

        <div className="related-posts__grid">
            {related.map((r) => (
            <RelatedPostCard
                key={r.post.id}
                title={r.post.title}
                href={r.post.href}
                taxonomyText={r.post.taxonomyLabels.join(" / ")}
                date={r.post.date}
                readingMinutes={r.post.readingMinutes}
                thumbnail={r.post.thumbnail}
                badgeText={r.reason === "taxonomy" ? "Same taxonomy" : r.tagMatches > 0 ? "Same tags" : undefined}
            />
            ))}
        </div>
        </section>
    );
}