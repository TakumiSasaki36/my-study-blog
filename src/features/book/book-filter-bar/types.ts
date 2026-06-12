export type filterOption = {
    label: string;
    value: string;
}

export type BookFilterBarProps = {
    sortOptions: filterOption[];
    categoryOptions: filterOption[];

    selectedSort: string;
    selectedCategory: string;

    onSortChange: (value: string) => void;
    onCategoryChange: (value: string) => void;

    className?: string;
}