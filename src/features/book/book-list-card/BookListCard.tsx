import "./BookListCard.css";
import type { BookListCardProps } from "./types";
import { withBase } from "../../../shared/lib/withBase";

function renderStars(rating: number) {
    const safe = Math.max(0, Math.min(5, rating));
    const full = Math.floor(safe);
    const hasHalf = safe - full >= 0.5;
    const empty = 5 - full - (hasHalf ? 1 : 0);

    const stars: Array<"full" | "half" | "empty"> = [
        ...Array(full).fill("full"),
        ...(hasHalf ? (["half"] as const) : []),
        ...Array(empty).fill("empty"),
    ];

    return stars;
}

export function BookListCard({
    title,
    description,
    author,
    imageSrc,
    imageAlt = `${title} cover`,
    tags = [],
    rating,
    buttonLabel = "View on Amazon",
    buttonHref,
}: BookListCardProps) {
    const stars = typeof rating === "number" ? renderStars(rating) : [];

    return (
        <article className="book-list-card">
        <div className="book-list-card__image-wrap">
            <img src={withBase(imageSrc)} alt={imageAlt} className="book-list-card__image" />
        </div>

        <div className="book-list-card__content">
            <h3 className="book-list-card__title">{title}</h3>

            <p className="book-list-card__description">{description}</p>

            <p className="book-list-card__author">by {author}</p>

            <div className="book-list-card__meta-row">
            <div className="book-list-card__tags">
                {tags.map((tag, index) => (
                <span key={`${tag.label}-${index}`} className="book-list-card__tag">
                    {tag.label}
                </span>
                ))}
            </div>

            <div className="book-list-card__right">
                {typeof rating === "number" && (
                <div
                    className="book-list-card__rating"
                    aria-label={`Rating ${rating} out of 5`}
                    title={`${rating} / 5`}
                >
                    {stars.map((star, index) => (
                    <span
                        key={`${star}-${index}`}
                        className={`book-list-card__star book-list-card__star--${star}`}
                        aria-hidden="true"
                    >
                        ★
                    </span>
                    ))}
                </div>
                )}

                {buttonHref ? (
                <a
                    className="book-list-card__button"
                    href={withBase(buttonHref)}
                    target="_blank"
                    rel="noreferrer"
                >
                    {buttonLabel}
                </a>
                ) : (
                <button type="button" className="book-list-card__button">
                    {buttonLabel}
                </button>
                )}
            </div>
            </div>
        </div>
        </article>
    );
}