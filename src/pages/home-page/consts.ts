
/**
 * Home page のナビゲーションアイテム
 */
export const homeNavItems = [
    { label: "Home", href: "/", isActive: true },
    { label: "Categories", href: "/categories" },
    { label: "Posts", href: "/posts" },
    { label: "Book", href: "/books" },
    // Profile は一時的に非公開
    // { label: "Profile", href: "/profile" },
    { label: "Contact", href: "/contact" },
];

/**
 * Home page に表示するセクションカード
 */
export const homeSections = {
    about: {
        title: "このブログについて",
        description: "数学（解析学，代数学，幾何学），データサイエンス，フィットネスについてまとめるブログです．"   
    },
    category: {
        title: "Select a Category",
        description: "興味のある分野から記事を探せます．"
    }
}

/**
 * Header の設定
 */
export const homeHeaderContents = {
    siteTitle: "Study Blog",
    subtitle: "A blog about Mathematics, Fitness, & Data Science",
    backgroundImages: [
        "/images/header/Geometry.jpg"
    ],
    //logoImageSrc: "images/header/BlogLogo.png",
    primaryButtonLabel: "Explore Categories",
    primaryButtonHref: "/categories",
    secondaryButtonLabel: "View Latest Posts",
    secondaryButtonHref: "/posts",
    rotateIntervalMs: 5000
}

/**
 * Home page に表示するカテゴリー一覧
 */
export const homeCategoryCards = [
    {
        title: "Mathematics",
        description: "解析学，代数学，幾何学など数学のあらゆる分野で学んだことをまとめます．",
        imageSrc: "/images/categories/MathematicsCategory.jpg",
        buttonLabel: "Read More",
        buttonHref: "/posts/math"
    },
    {
        title: "Fitness",
        description: "筋トレやランニング",
        imageSrc: "/images/categories/FitnessCategory.jpg",
        buttonLabel: "Read More",
        buttonHref: "/posts/fitness"
    }
];