import { TaxonomyKey } from "../../../../../../../features/posts/model/taxonomy/taxonomyKey";
import type { PostFrontmatter } from "../../../../../../../features/posts/model/types";

const meta: PostFrontmatter = {
  id: "geometric-negative",
  title: "幾何分布と負の二項分布",
  date: "2026-03-14",
  domain: "math",
  taxonomy: [
    TaxonomyKey.MATH,
    TaxonomyKey.ANARYSYS,
    TaxonomyKey.STATISTICS,
    TaxonomyKey.PROBABILITY_DISTRIBUTION,
    TaxonomyKey.DISCRETE_DISTRIBUTION
  ],
  tags: ["統計学", "確率", "分布", "幾何分布", "負の二項分布"],
  readingMinutes: 10,
  thumbnail: "/images/header/Geometry.jpg",
  draft: false,

  pdfs: [
    {
      label: "補足ノート（PDF）",
      path: "/pdfs/math/probability/bernoulli-binomial-proof.pdf",
      embed: false, // true にするとページ内に iframe で埋め込み
    },
  ],
};

export default meta;