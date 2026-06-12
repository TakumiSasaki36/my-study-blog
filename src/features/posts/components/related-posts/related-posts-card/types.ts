export type RelatedPostCardProps = {
    title: string;
    href: string;
    taxonomyText: string;
    date: string;
    readingMinutes?: number;
    thumbnail?: string;
    badgeText?: string; // "Same taxonomy" / "Same tags" など
};