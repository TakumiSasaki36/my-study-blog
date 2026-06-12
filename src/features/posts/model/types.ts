import type { TaxonomyKey } from "./taxonomy/taxonomyKey";


export type PostDomain = "math" | "programming" | "data-science" | "fitnesss";

export type PostPdf = {
    label: string;
    path: string;
    embed?: boolean;
}

export type PostFrontmatter = {
    id: string;
    title: string;
    date: string;
    domain: PostDomain;
    taxonomy: TaxonomyKey[] | string[];
    tags?: string[];
    readingMinutes?: number;
    thumbnail?: string;
    draft?: boolean;
    pdfs?: PostPdf[];
}

export type PostIndexItem = PostFrontmatter & {
    href: string;
    taxonomyLabels: string[];
}