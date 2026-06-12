import type { BookTab, BookCategory } from "./booksTaxonomy";

export type BookTag = {
    label: string;
}

export type Book = {
    id: string;
    tab: BookTab;
    category: BookCategory;

    title: string;
    description: string;
    author: string;
    imageSrc: string;
    
    tags?: BookTag[];
    rating?: number;
    buttonHref?: string;
    buttonLabel?: string;
}