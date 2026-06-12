export const headerProps = {
    siteTitle: "Posts",
    subtitle: "Browse by deep taxonomy, search, and tags.",
    backgroundImages: ["/images/header/Geometry.jpg"],
    primaryButtonLabel: "Books",
    primaryButtonHref: "/books",
    // Profile は一時的に非公開のため Home に差し替え
    secondaryButtonLabel: "Home",
    secondaryButtonHref: "/",
    rotateIntervalMs: 5000,
};

export const navItems = [
    { label: "Home", href: "/" },
    { label: "Posts", href: "/posts", isActive: true },
    { label: "Book", href: "/books" },
    // Profile は一時的に非公開
    // { label: "Profile", href: "/profile" },
    { label: "Contact", href: "/contact" },
  ];