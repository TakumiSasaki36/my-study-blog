import "./RelatedPostsCard.css";
import type { RelatedPostCardProps } from "./types";
import { withBase } from "../../../../../shared/lib/withBase";

export function RelatedPostCard({
    title,
    href,
    taxonomyText,
    date,
    readingMinutes,
    thumbnail,
    badgeText,
}: RelatedPostCardProps) {
    return (
        <article className="related-card">
            <a className="related-card__link" href={withBase(href)}>
                {thumbnail ? (
                    <div className="related-card__thumb">
                        <img className="related-card__thumb-img" src={withBase(thumbnail)} alt="" />
                    </div>
                ) : null}

                <div className="related-card__body">
                    {badgeText ? <div className="related-card__badge">{badgeText}</div> : null}
                    <div className="related-card__path" title={taxonomyText}>
                        {taxonomyText}
                    </div>
                    <h4 className="related-card__title">{title}</h4>
                    <div className="related-card__meta">
                        <span>{date}</span>
                        {typeof readingMinutes === "number" ? <span>• {readingMinutes} min</span> : null}
                    </div>
                </div>
            </a>
        </article>
    );
}