import { TaxonomyKey } from "./taxonomyKey";

/**
 * taxonomy の label を定義します．
 */
export const TaxonomyLabel: Record<string, string> = {
    /**
     * 数学
     */
    [TaxonomyKey.MATH]: "数学",

    [TaxonomyKey.ALGEBRA]: "代数学",
    [TaxonomyKey.ANARYSYS]: "解析学",
    [TaxonomyKey.GEOMETRY]: "幾何学",

    /* 統計学 */
    [TaxonomyKey.STATISTICS]: "統計学",
    [TaxonomyKey.PROBABILITY_DISTRIBUTION]: "確率分布",
    [TaxonomyKey.DISCRETE_DISTRIBUTION]: "離散分布",
    [TaxonomyKey.CONTINUOUS_DISTRIBUTION]: "連続分布",
    // 確率論
    [TaxonomyKey.PROBABILITY_THEORY]: "確率論",

    // 線型代数
    [TaxonomyKey.LINEAR_ALGEBRA]: "線型代数学",
    [TaxonomyKey.QUADRATIC_FORM]: "二次形式",
    [TaxonomyKey.TENSOR_ALGEBRA]: "テンソル代数",

    // 環論
    [TaxonomyKey.RING_THEORY]: "環論",
    [TaxonomyKey.COMMUTATIVE_RING_THEORY]: "可換環論",
    [TaxonomyKey.NON_COMMUTATIVE_RING_THEORY]: "非可換環論",

    // 有限群論
    [TaxonomyKey.FINITE_GROUP]: "有限群論",
    [TaxonomyKey.REPRESENTATION_THEORY]: "表現論",
    [TaxonomyKey.CHARACTER_THEORY]: "指標理論",
    // Lie 代数学
    [TaxonomyKey.LIE_ALGEBRA]: "Lie 代数",
    [TaxonomyKey.LIE_ALGEBRA_REPRESENTATION]: "Lie 代数の表現論",
    [TaxonomyKey.LIE_GROUP]: "Lie 群論",
    [TaxonomyKey.LIE_GROUP_REPRESENTATION]: "Lie 群の表現論",

    /**
     * プログラミング
     */
    [TaxonomyKey.PROGRAMMING]: "プログラミング",

    [TaxonomyKey.FRONTEND]: "フロントエンド",
    [TaxonomyKey.BACKEND]: "バックエンド",
    [TaxonomyKey.VUE]: "Vue.js",

}