export type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;

    /**
     * 省略時表示（...）を使う場合の表示数
     * 例: siblingCount=1 → 1 ... 4 5 [6] 7 8 ... 20
     */
    siblingCount?: number;

    className?: string;
};


export type PageItem = number | "ellipsis-left" | "ellipsis-right";