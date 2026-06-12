/**
 * taxonomy で使用できる key を定義します．
 */
export const TaxonomyKey = {
    /**
     * domain 
     */
    MATH: "math",
    PROGRAMMING: "programming",
    DATA_SCIENCE: "data_science",
    FITNESS: "fitness",

    /**
     * math 
     */
    ALGEBRA: "algebra",
    ANARYSYS: "anarysis",
    GEOMETRY: "geometry",

    /** 統計学 */
    STATISTICS: "statistics",
    // 確率分布
    PROBABILITY_DISTRIBUTION: "probability-distribution",
    // 離散分布
    DISCRETE_DISTRIBUTION: "discrete-distribution",
    // 連続分布
    CONTINUOUS_DISTRIBUTION: "continuous-distribution",

    // 確率論
    PROBABILITY_THEORY: "probability-theory",
    // 線型代数
    LINEAR_ALGEBRA: "linear-algebra",
    TENSOR_ALGEBRA: "tensor-algebra",
    QUADRATIC_FORM: "quadratic-form",
    // 環論
    RING_THEORY: "ring-theory",
    COMMUTATIVE_RING_THEORY: "commutative-ring-theory",
    NON_COMMUTATIVE_RING_THEORY: "non-commutative-ring-theory",
    // 表現論
    REPRESENTATION_THEORY: "representation-theory",
    CHARACTER_THEORY: "character-theory",
    // 有限群論
    FINITE_GROUP: "finite-group",
    // Lie 代数学
    LIE_ALGEBRA: "lie-algebra",
    LIE_ALGEBRA_REPRESENTATION: "lie-algebra-representation",
    // Lie 群論
    LIE_GROUP: "lie-group",
    LIE_GROUP_REPRESENTATION: "lie-group-representation",

    /**
     * programming
     */
    FRONTEND: "frontend",
    BACKEND: "backend",
    VUE: "vue",
}

export type TaxonomyKey = typeof TaxonomyKey[keyof typeof TaxonomyKey];