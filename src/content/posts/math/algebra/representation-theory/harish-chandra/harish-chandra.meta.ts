import type { PostFrontmatter } from "../../../../../../features/posts/model/types";
import { TaxonomyKey } from "../../../../../../features/posts/model/taxonomy/taxonomyKey";

const meta: PostFrontmatter = {
    id: "harish-chandra",
    title: "Harish-Chandra の定理",
    date: "2026-03-08",
    domain: "math",
    taxonomy: [
        TaxonomyKey.MATH, 
        TaxonomyKey.ALGEBRA, 
        TaxonomyKey.LIE_ALGEBRA,
        TaxonomyKey.LIE_ALGEBRA_REPRESENTATION,
    ],
    tags: ["表現論", "Lie理論", "Harish-Chandra"],
    readingMinutes: 8,
    thumbnail: "/images/header/Geometry.jpg",
    draft: false,
    pdfs: [
        { label: "詳細証明（PDF）", path: "/pdfs/math/algebra/harish-chandra-proof.pdf", embed: false },
    ],
};

export default meta;