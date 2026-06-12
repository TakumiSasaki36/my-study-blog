import type { SectionCardProps } from "./types";
import "./SectionCard.css";

export function SectionCard({
    title,
    description,
    children,
    className = ""
}: SectionCardProps) {
    return (
        <section className={`section-card ${className}`.trim()}>
            <div className="section-card__header">
                <h2 className="section-card__title">{title}</h2>
                {description ? (
                    <p className="section-card__description">{description}</p>
                ) : null}
            </div>

            <div className="section-card__body">{children}</div>
        </section>
    )
}