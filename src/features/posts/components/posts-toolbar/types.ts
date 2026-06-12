import type { PostDomain } from "../../model/types";
import type { SortKey } from "../../model/filter/filter";

export type Option = { label: string; value: string };

export type DomainFilter = "all" | PostDomain;

export type PostsToolbarProps = {
    searchText: string;
    onSearchTextChange: (value: string) => void;

    selectedDomain: "all" | PostDomain;
    onDomainChange: (value: "all" | PostDomain) => void;

    selectedSort: SortKey;
    onSortChange: (value: SortKey) => void;

    onSubmit?: () => void;
};