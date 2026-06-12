export type BookSectionTab = {
    label: string;
    value: string;
}

export type BookSectionHeaderProps = {
    title: string;
    description: string;
    backgroundImageSrc?: string;
    tabs: BookSectionTab[];
    activeTab: string;
    onTabChange: (value: string) => void;
    children?: React.ReactNode;
}