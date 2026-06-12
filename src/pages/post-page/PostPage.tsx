import { useMemo, useState } from "react";
import "./PostPage.css";

import { MainLayout } from "../../shared/components/layout/main-layout";
import { Pagination } from "../../shared/components/common/pagination/Pagination";
import { postIndex } from "../../features/posts/model/postIndex";

import { TaxonomyKey } from "../../features/posts/model/taxonomy/taxonomyKey";
import type { TaxonomyNode } from "../../features/posts/model/taxonomy/taxonomy";
import { TaxonomyTree } from "../../features/posts/model/taxonomy/taxonomy";
import { TaxonomyTreeView } from "../../features/posts/components/taxonomy-tree/TaxonomyTreeView";

import { PostsToolbar } from "../../features/posts/components/posts-toolbar/PostsToolbar";
import type { DomainFilter } from "../../features/posts/components/posts-toolbar/types";
import { SortItems } from "../../features/posts/model/filter/const";
import type { SortKey } from "../../features/posts/model/filter/filter";

import { PostListCard } from "../../features/posts/components/post-list-card";

import { headerProps, navItems } from "./consts";


function toRoots(tree: Record<TaxonomyKey, TaxonomyNode>): TaxonomyNode[] {
    return Object.values(tree);
}

function isPrefixPath(prefix: TaxonomyKey[], full: TaxonomyKey[]) {
    if (prefix.length === 0) return true;
    if (prefix.length > full.length) return false;
    for (let i = 0; i < prefix.length; i++) {
        if (prefix[i] !== full[i]) return false;
    }
    return true;
}

export function PostPages() {
    // ---- left tree ----
    const [selectedPath, setSelectedPath] = useState<TaxonomyKey[]>([]);
    const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
    const roots = useMemo(() => toRoots(TaxonomyTree), []);

    // ---- toobat state ----
    const [searchText, setSearchText] = useState("");
    const [selectedDomain, setSelectedDomain] = useState<DomainFilter>("all");
    const [selectedSort, setSelectedSort] = useState<SortKey>(SortItems.DATE_DESC);

    // ---- paging ----
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 8;

    // ---- filtering ----
    const filtered = useMemo(() => {
        let list = postIndex;

        // taxonomy 絞り込み（配下）
        if (selectedPath.length > 0) {
        list = list.filter((p) => isPrefixPath(selectedPath, p.taxonomy as TaxonomyKey[]));
        }

        // domain
        if (selectedDomain !== "all") {
        list = list.filter((p) => p.domain === selectedDomain);
        }

        // search（title / tags / taxonomyLabels）
        const q = searchText.trim().toLowerCase();
        if (q) {
            list = list.filter((p) => {
                const haystack = [
                    p.title,
                    p.taxonomyLabels?.join(" "),
                    (p.tags ?? []).join(" "),
                ].join(" ").toLowerCase();
                return haystack.includes(q);
            });
        }

        // sort
        const sorted = [...list];
        switch (selectedSort) {
            case SortItems.DATE_ASC:
                sorted.sort((a, b) => (a.date > b.date ? 1 : -1));
                break;
            case SortItems.DATE_DESC:
                sorted.sort((a, b) => (a.date < b.date ? 1 : -1));
                break;
            case SortItems.READING_DESC:
                sorted.sort((a, b) => (b.readingMinutes ?? 0) - (a.readingMinutes ?? 0));
                break;
            case SortItems.TITLE_ASC:
                sorted.sort((a, b) => a.title.localeCompare(b.title, "ja"));
                break;
        }

        return sorted;
    }, [selectedPath, selectedDomain, searchText, selectedSort]);


    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const safePage = Math.max(1, Math.min(currentPage, totalPages));

    const paged = useMemo(() => {
        const start = (safePage - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, safePage, pageSize]);

    // ---- tree handler ----
    const toggleExpand = (path: TaxonomyKey[]) => {
        const key = path.join(">");
        setExpanded((prev) => {
            const next = new Set(prev);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const selectPath = (path: TaxonomyKey[]) => {
        setSelectedPath(path);
        setCurrentPage(1);
        setExpanded((prev) => {
            const next = new Set(prev);
            for (let i = 1; i <= path.length; i++) {
                next.add(path.slice(0, i).join(">"));
            }
            return next;
        });
    };

    // --- toolbar handlers（変更したら1ページ目へ） ---
    const handleSearchTextChange = (v: string) => {
        setSearchText(v);
        setCurrentPage(1);
    };

    const handleDomainChange = (v: DomainFilter) => {
        setSelectedDomain(v);
        setCurrentPage(1);
    };

    const handleSortChange = (v: SortKey) => {
        setSelectedSort(v);
        setCurrentPage(1);
    };

    const handlePageChange = (p: number) => {
        const clamped = Math.max(1, Math.min(p, totalPages));
        setCurrentPage(clamped);
    }

    const handleSubmit = () => {
        // 今は Enter/ボタンで特に何もしなくてもOK（検索は即時反映）
        // 将来、サーバ検索にしたい場合はここで実行
    };

    return (
        <MainLayout headerProps={headerProps} navigationProps={{ items: navItems }}>
            <section className="posts-page">
                <div className="posts-page__inner">
                    <PostsToolbar
                        searchText={searchText}
                        onSearchTextChange={handleSearchTextChange}
                        selectedDomain={selectedDomain}
                        onDomainChange={handleDomainChange}
                        selectedSort={selectedSort}
                        onSortChange={handleSortChange}
                        onSubmit={handleSubmit}
                    />

                    <div className="posts-page__layout">
                        <aside>
                            <TaxonomyTreeView
                                roots={roots}
                                selectedPath={selectedPath}
                                expanded={expanded}
                                onToggleExpand={toggleExpand}
                                onSelectPath={selectPath}
                            />
                        </aside>

                        <main>
                            <div className="posts-page__list">
                                {paged.map((p) => (
                                    <PostListCard
                                        key={p.id}
                                        post={p}
                                        onTagClick={(tag) => {
                                            setSearchText(tag);
                                            setCurrentPage(1);
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="posts-page__pagination">
                                <Pagination
                                    currentPage={safePage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            </div>
                        </main>
                    </div>
                </div>
            </section>
        </MainLayout>
    )
}