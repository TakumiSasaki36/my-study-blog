import "./BookFilterBar.css";
import type { BookFilterBarProps } from "./types";

export function BookFilterBar({
    sortOptions,
    categoryOptions,
    selectedSort,
    selectedCategory,
    onSortChange,
    onCategoryChange,
    className = ""
}: BookFilterBarProps) {
    return (
        <div className={`book-filter-bar ${className}`.trim()}>
            <div className="book-filter-bar__group">
                <label htmlFor="book-sort" className="book-filter-bar__label">
                    並び替え
                </label>
                <select
                    id="book-sort"
                    className="book-filter-bar__select"
                    value={selectedSort}
                    onChange={(e) => onSortChange(e.target.value)}
                >
                    {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="book-filter-bar__group">
                <label htmlFor="book-category" className="book-filter-bar__label">
                    カテゴリ
                </label>
                <select
                    id="book-category"
                    className="book-filter-bar__select"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                >
                    {categoryOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}