import "./BookSectionHeader.css";
import type { BookSectionHeaderProps } from "./types";
import { withBase } from "../../../shared/lib/withBase";

export function BookSectionHeader({
    title,
    description,
    backgroundImageSrc,
    tabs,
    activeTab,
    onTabChange,
    children
}: BookSectionHeaderProps) {
    const heroStyle = backgroundImageSrc 
        ? { 
            backgroundImage: `linear-gradient(rgba(25, 68, 55, 0.55), rgba(25, 68, 55, 0.55)), url(${withBase(backgroundImageSrc)})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
        }: undefined;

    return (
        <section className="book-section-header" aria-label="Book section header">
            <div className="book-section-header__hero" style={heroStyle}>
                <h2 className="book-section-header__title">{title}</h2>
                <p className="book-section-header__description">{description}</p>
            </div>

            <div className="book-section-header__tabs-row">
                <div className="book-section-header__tabs" role="tablist" aria-label="Book categories">
                    {tabs.map((tab) => {
                        const isActive = tab.value === activeTab;
                        return (
                            <button
                                key={tab.value}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`book-section-header__tab ${isActive ? "is-active" : ""}`}
                                onClick={() => onTabChange(tab.value)}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {children ? (
                <div className="book-ssection-header__filter-row">
                    {children}
                </div>
            ) : null}
        </section>
    )
}