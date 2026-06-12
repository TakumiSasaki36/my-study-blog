import type React from "react";

export type BookSectionTab = {
    label: string;
    value: string;
}

export type BookSectionHeaderProps = {
    title: string;
    description: string;
    backgroundImageSr?: string;

    tabs: BookSectionTab[];
    activeTab: string;
    onTagChange: (value: string) => void;

    children?: React.ReactNode;
}