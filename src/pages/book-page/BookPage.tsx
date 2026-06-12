import { useMemo, useState } from "react";
import "./BookPage.css";

import { MainLayout } from "../../shared/components/layout/main-layout";
import { Pagination } from "../../shared/components/common/pagination/Pagination"; // ← 追加
import { BookListCard } from "../../features/book/book-list-card/BookListCard";
import { BookSectionHeader } from "../../features/book/book-section-header/BookSectionHeader";
import { BookFilterBar } from "../../features/book/book-filter-bar";

import { books } from "../../content/books";
import { bookHeaderContents, bookNavItems, tabs, sortOptions, categoryOptions } from "./consts";

export function BookPage() {
    const [activeTab, setActiveTab] = useState("math");
    const [selectedSort, setSelectedSort] = useState("recommended");
    const [selectedCategory, setSelectedCategory] = useState("all");

    // ページング
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 6;

    // フィルタ & ソート（いったん最低限）
    const filteredBooks = useMemo(() => {
        let list = books.filter((b) => b.tab === activeTab);

        if (selectedCategory !== "all") {
            list = list.filter((b) => b.category === selectedCategory);
        }

        // sort はあとでOK（今はそのまま）
        return list;
    }, [activeTab, selectedCategory, selectedSort]);

    // 総ページ数
    const totalPages = Math.max(1, Math.ceil(filteredBooks.length / pageSize));

    // currentPage が範囲外になったら戻す（フィルタで件数が減った時の対策）
    const safeCurrentPage = Math.min(currentPage, totalPages);

    // 表示する本だけ切り出し
    const pagedBooks = useMemo(() => {
        const start = (safeCurrentPage - 1) * pageSize;
        return filteredBooks.slice(start, start + pageSize);
    }, [filteredBooks, safeCurrentPage]);

    // タブ/カテゴリ/並び替えが変わったらページを 1 に戻す
    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        setCurrentPage(1);
    };

    const handleCategoryChange = (cat: string) => {
        setSelectedCategory(cat);
        setCurrentPage(1);
    };

    const handleSortChange = (sort: string) => {
        setSelectedSort(sort);
        setCurrentPage(1);
    };

     return (
        <MainLayout headerProps={bookHeaderContents} navigationProps={{ items: bookNavItems }}>
            <section className="book-page">
                <div className="book-page__inner">
                    <BookSectionHeader
                        title="Books"
                        description="Books that delve into the world of mathematics, theory, and problem-solving."
                        backgroundImageSrc="/images/header/Ocean.jpg"
                        tabs={tabs}
                        activeTab={activeTab}
                        onTabChange={handleTabChange}
                    >
                        <BookFilterBar
                        sortOptions={sortOptions}
                        categoryOptions={categoryOptions}
                        selectedSort={selectedSort}
                        selectedCategory={selectedCategory}
                        onSortChange={handleSortChange}
                        onCategoryChange={handleCategoryChange}
                        />
                    </BookSectionHeader>

                <div className="book-page__list">
                    {pagedBooks.map((b) => (
                    <BookListCard
                        key={b.id}
                        title={b.title}
                        description={b.description}
                        author={b.author}
                        imageSrc={b.imageSrc}
                        tags={b.tags}
                        rating={b.rating}
                        buttonLabel={b.buttonLabel}
                        buttonHref={b.buttonHref}
                    />
                    ))}
                </div>

                <div className="book-page__pagination">
                    <Pagination
                    currentPage={safeCurrentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    siblingCount={1}
                    />
                </div>
            </div>
        </section>
    </MainLayout>
  );
}