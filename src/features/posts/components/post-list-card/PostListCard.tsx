import "./PostListCard.css";
import type { PostListCardProps } from "./types";
import { withBase } from "../../../../shared/lib/withBase";

function ellipsisMiddle(text: string, max = 99) {
    if (text.length <= max) return text;
    return text.slice(0, Math.floor(max * 0.7)) + "…" + text.slice(-Math.floor(max * 0.2));
}

export function PostListCard({ post, onTagClick }: PostListCardProps) {
    const {
        title,
        href,
        date,
        readingMinutes,
        taxonomyLabels,
        tags = [],
        thumbnail,
    } = post;

    return (
        <article className="post-card">
            {thumbnail ? (
                <a className="post-card__thumb" href={withBase(href)} aria-label={`Open: ${title}`}>
                    <img className="post-card__thumb-img" src={withBase(thumbnail)} alt="" />
                </a>
            ) : null}

            <div className="post-card__body">
                <div className="post-card__path" title={taxonomyLabels.join(" / ")}>
                    {ellipsisMiddle(taxonomyLabels.join(" / "), 80)}
                </div>

                <h3 className="post-card__title">
                    <a className="post-card__title-link" href={withBase(href)}>
                        {title}
                    </a>
                </h3>

                <div className="post-card__meta">
                    <span className="post-card__date">{date}</span>
                    {typeof readingMinutes === "number" ? (
                        <span className="post-card__dot">・</span>
                    ) : null}
                    {typeof readingMinutes === "number" ? (
                        <span className="post-card__reading">{readingMinutes} min</span>
                    ) : null}
                </div>

                {tags.length > 0 ? (
                    <div className="post-card__tags" aria-label="Tags">
                        {tags.map((t) => (
                            <button
                                key={t}
                                type="button"
                                className="post-card__tag"
                                onClick={() => onTagClick?.(t)}
                                title={`Filter by tag: ${t}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                ) : null}
            </div>
        </article>
    )
}