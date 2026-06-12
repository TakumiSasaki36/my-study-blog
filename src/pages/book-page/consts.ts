import { BookCategory } from "../../content/books/booksTaxonomy";

/**
 * Header の設定
 */
export const bookHeaderContents = {
    siteTitle: "Study Blog",
    subtitle: "A blog about Mathematics, Fitness, & Data Science",
    backgroundImages: [
        "/images/header/Ocean.jpg",
    ],
    //logoImageSrc: "images/header/BlogLogo.png",
    primaryButtonLabel: "Explore Categories",
    primaryButtonHref: "/categories",
    secondaryButtonLabel: "View Latest Posts",
    secondaryButtonHref: "/posts",
    rotateIntervalMs: 5000
}

/**
 * Home page のナビゲーションアイテム
 */
export const bookNavItems = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    { label: "Posts", href: "/posts" },
    { label: "Book", href: "/books", isActive: true },
    // Profile は一時的に非公開
    // { label: "Profile", href: "/profile" },
    { label: "Contact", href: "/contact" },
];

export const tabs = [
  { label: "Mathematics", value: "math" },
  { label: "Programming", value: "programming" },
  { label: "Fitness", value: "fitness" },
  { label: "Data Science", value: "data-science" },
];

export const sortOptions = [
  { label: "おすすめ順", value: "recommended" },
  { label: "評価順", value: "rating_desc" },
];

export const categoryOptions = [
  { label: "カテゴリ すべて", value: "all" },
  { label: "解析学", value: BookCategory.ANALYSIS },
  { label: "代数学", value: BookCategory.ALGEBRA },
  { label: "幾何学", value: BookCategory.GEOMETRY },
];