export type NavItem = {
    label: string;
    href: string;
    isActive?: boolean;
}

export type NavigationProps = {
    siteTitle?: string;
    logoImageSrc?: string;
    items: NavItem[];
}