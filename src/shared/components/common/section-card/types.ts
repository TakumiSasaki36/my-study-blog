import type { ReactNode } from "react";

export type SectionCardProps = {
    title: string;
    description?: string;
    children: ReactNode;
    className?: string;
}