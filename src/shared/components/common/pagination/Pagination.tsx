import "./Pagination.css";
import type { PaginationProps, PageItem } from "./types";



function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(max, value));
}

function buildPageItems(
    currentPage: number,
    totalPages: number,
    siblingCount: number
): PageItem[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const items: PageItem[] = [];
    const left = Math.max(2, currentPage - siblingCount);
    const right = Math.min(totalPages - 1, currentPage + siblingCount);

    items.push(1);

    if (left > 2) {
        items.push("ellipsis-left");
    }

    for (let p = left; p <= right; p++) {
        items.push(p);
    }

    if (right < totalPages - 1) {
        items.push("ellipsis-right");
    }

    items.push(totalPages);

    return items;
}

export function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    siblingCount = 1,
    className = "",
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const safeCurrent = clamp(currentPage, 1, totalPages);
    const pageItems = buildPageItems(safeCurrent, totalPages, siblingCount);

    return (
        <nav
            className={`pagination ${className}`.trim()}
            aria-label="Pagination"
        >
        <button
            type="button"
            className="pagination__button"
            onClick={() => onPageChange(safeCurrent - 1)}
            disabled={safeCurrent === 1}
        >
            ‹ Prev
        </button>

        <ol className="pagination__list">
            {pageItems.map((item, index) => {
            if (typeof item !== "number") {
                return (
                    <li 
                        key={`${item}-${index}`} 
                        className="pagination__ellipsis" 
                        aria-hidden="true"
                    >
                        …
                    </li>
                );
            }

            const isActive = item === safeCurrent;

            return (
                <li key={item}>
                <button
                    type="button"
                    className={`pagination__button pagination__button--page ${isActive ? "is-active" : ""}`}
                    onClick={() => onPageChange(item)}
                    aria-current={isActive ? "page" : undefined}
                >
                    {item}
                </button>
                </li>
            );
            })}
        </ol>

        <button
            type="button"
            className="pagination__button"
            onClick={() => onPageChange(safeCurrent + 1)}
            disabled={safeCurrent === totalPages}
        >
            Next ›
        </button>
        </nav>
    );
}