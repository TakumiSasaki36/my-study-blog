import type { PostIndexItem } from "../types";
import type { TaxonomyKey } from "../taxonomy/taxonomyKey";
import type { PostDomain } from "../types";
import { SortItems } from "./const";

export type SortKey = typeof SortItems[keyof typeof SortItems];

export function isPrefixPath(prefix: TaxonomyKey[], full: TaxonomyKey[]) {
    if (prefix.length === 0) return true;
    if (prefix.length > full.length) return false;
    for (let i = 0; i < prefix.length; i++) {
        if (prefix[i] !== full[i]) return false;
    }
    return true;
}

export function filterByTaxonomyPrefix(posts: PostIndexItem[], selectedPath: TaxonomyKey[]) {
    if (selectedPath.length === 0) return posts;
    return posts.filter((p) => isPrefixPath(selectedPath, p.taxonomy as TaxonomyKey[]));
}

export function filterByDomain(posts: PostIndexItem[], domain: "all" | PostDomain) {
    if (domain === "all") return posts;
    return posts.filter((p) => p.domain === domain);
}

export function filterBySearch(posts: PostIndexItem[], query: string) {
    const q = query.trim().toLowerCase();
    if (!q) return posts;

    return posts.filter((p) => {
        const haystack = [
            p.title,
            p.taxonomyLabels?.join(" "),
            (p.tags ?? []).join(" "),
        ].join(" ").toLowerCase();

        return haystack.includes(q);
    });
}

export function sortPosts(posts: PostIndexItem[], sortKey: SortKey) {
    const list = [...posts];
    switch (sortKey) {
        case SortItems.DATE_ASC:
            return list.sort((a, b) => (a.date > b.date ? 1 : -1));
        case SortItems.DATE_DESC:
            return list.sort((a, b) => (a.date < b.date ? 1 : -1));
        case SortItems.READING_DESC:
            return list.sort((a, b) => (b.readingMinutes ?? 0) - (a.readingMinutes ?? 0));
        case SortItems.TITLE_ASC:
            return list.sort((a, b) => a.title.localeCompare(b.title, "ja"));
        default:
            return list;
    }
}