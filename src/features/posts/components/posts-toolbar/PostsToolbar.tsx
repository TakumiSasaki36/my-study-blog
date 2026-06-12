import type { SortKey } from "../../model/filter/filter";
import "./PostsToolbar.css";
import type { DomainFilter, PostsToolbarProps } from "./types";

export function PostsToolbar({
    searchText,
    onSearchTextChange,
    selectedDomain,
    onDomainChange,
    selectedSort,
    onSortChange,
    onSubmit,
}: PostsToolbarProps) {
    return (
        <div className="posts-toolbar">
            <div className="posts-toolbar__search">
                <input
                    className="posts-toolbar__input"
                    value={searchText}
                    onChange={(e) => onSearchTextChange(e.target.value)}
                    placeholder="Search (title / tags / taxonomy)…"
                    onKeyDown={(e) => {
                        if (e.key === "Enter") onSubmit?.();
                    }}
                />
            <button type="button" className="posts-toolbar__btn" onClick={onSubmit}>
                Search
            </button>
        </div>

        <div className="posts-toolbar__filters">
            <div className="posts-toolbar__group">
                <label className="posts-toolbar__label">Domain</label>
                <select
                    className="posts-toolbar__select"
                    value={selectedDomain}
                    onChange={(e) => onDomainChange(e.target.value as DomainFilter)}
                >
                    <option value="all">All</option>
                    <option value="math">Math</option>
                    <option value="programming">Programming</option>
                    <option value="data-science">Data Science</option>
                    <option value="fitness">Fitness</option>
                </select>
            </div>

            <div className="posts-toolbar__group">
                <label className="posts-toolbar__label">Sort</label>
                <select
                    className="posts-toolbar__select"
                    value={selectedSort}
                    onChange={(e) => onSortChange(e.target.value as SortKey)}
                >
                    <option value="date_desc">Newest</option>
                    <option value="date_asc">Oldest</option>
                    <option value="reading_desc">Reading time</option>
                    <option value="title_asc">Title</option>
                </select>
            </div>
        </div>
    </div>
  );
}