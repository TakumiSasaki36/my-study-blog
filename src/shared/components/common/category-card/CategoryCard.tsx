import "./CategoryCard.css";
import type { CategoryCardProps } from "./types";
import { withBase } from "../../../lib/withBase";

export function CategoryCard({
    title,
    description,
    imageSrc,
    buttonLabel,
    buttonHref
}: CategoryCardProps) {
    return (
        <article className="category-card">
            <div className="category-card__image-wrap">
                <img
                    src={withBase(imageSrc)}
                    alt={title}
                    className="category-card__image"
                />
            </div>

            <div className="category-card__content">
                <h3 className="category-card__title">{title}</h3>
                <p className="category-card__description">{description}</p>

                <a href={withBase(buttonHref)} className="category-card__button">
                    {buttonLabel}
                </a>
            </div>
        </article>
    )
}