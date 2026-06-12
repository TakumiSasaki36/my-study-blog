export type BookTag = {
    label: string;
};

export type BookListCardProps = {
    title: string;
    description: string;
    author: string;
    imageSrc: string;
    imageAlt?: string;
    tags?: BookTag[];
    rating?: number; // 0 ~ 5（小数OK）
    buttonLabel?: string;
    buttonHref?: string;
};