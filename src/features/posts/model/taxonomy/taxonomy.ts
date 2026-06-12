import { TaxonomyKey } from "./taxonomyKey";
import { TaxonomyLabel } from "./taxonomyLabel";

export type TaxonomyNode = {
    key: TaxonomyKey;
    label: string;
    children?: Record<string, TaxonomyNode>;
}

/**
 * label の手書きを禁止するためのヘルパー関数です．
 * @param key 
 * @param children 
 * @returns 
 */
function node(key: TaxonomyKey, children?: Record<TaxonomyKey, TaxonomyNode>): TaxonomyNode {
    return {
        key,
        label:TaxonomyLabel[key],
        ...(children ? { children } : {}),
    };
}

/**
 * taxonomy の親子関係を定義します．
 */
export const TaxonomyTree: Record<TaxonomyKey, TaxonomyNode> = {
    /**数学 */
    [TaxonomyKey.MATH]: node(TaxonomyKey.MATH, {
        /**解析学 */
        [TaxonomyKey.ANARYSYS]: node(TaxonomyKey.ANARYSYS, {
            /**統計学 */
            [TaxonomyKey.STATISTICS]: node(TaxonomyKey.STATISTICS, {
                /**確率分布 */
                [TaxonomyKey.PROBABILITY_DISTRIBUTION]: node(TaxonomyKey.PROBABILITY_DISTRIBUTION, {
                    // 離散分布
                    [TaxonomyKey.DISCRETE_DISTRIBUTION]: node(TaxonomyKey.DISCRETE_DISTRIBUTION),
                    // 連続分布
                    [TaxonomyKey.CONTINUOUS_DISTRIBUTION]: node(TaxonomyKey.CONTINUOUS_DISTRIBUTION)
                })
            }),
            
            /**確率論 */
            [TaxonomyKey.PROBABILITY_THEORY]: node(TaxonomyKey.PROBABILITY_THEORY)
        }),

        /**幾何学 */
        [TaxonomyKey.GEOMETRY]: node(TaxonomyKey.GEOMETRY, {
            [TaxonomyKey.LIE_GROUP]: node(TaxonomyKey.LIE_GROUP, {
                [TaxonomyKey.LIE_GROUP_REPRESENTATION]: node(TaxonomyKey.LIE_GROUP_REPRESENTATION)
            }),
        }),

        /**代数学 */
        [TaxonomyKey.ALGEBRA]: node(TaxonomyKey.ALGEBRA, {
            /**線型代数学 */
            [TaxonomyKey.LINEAR_ALGEBRA]: node(TaxonomyKey.LINEAR_ALGEBRA, {
                [TaxonomyKey.QUADRATIC_FORM]: node(TaxonomyKey.QUADRATIC_FORM),
                [TaxonomyKey.TENSOR_ALGEBRA]: node(TaxonomyKey.TENSOR_ALGEBRA)
            }),

            /**有限群論 */
            [TaxonomyKey.FINITE_GROUP]: node(TaxonomyKey.FINITE_GROUP, {
                [TaxonomyKey.REPRESENTATION_THEORY]: node(TaxonomyKey.REPRESENTATION_THEORY, {
                    [TaxonomyKey.CHARACTER_THEORY]: node(TaxonomyKey.CHARACTER_THEORY)
                })
            }),

            /**環論 */
            [TaxonomyKey.RING_THEORY]: node(TaxonomyKey.RING_THEORY, {
                [TaxonomyKey.COMMUTATIVE_RING_THEORY]: node(TaxonomyKey.COMMUTATIVE_RING_THEORY),
                [TaxonomyKey.NON_COMMUTATIVE_RING_THEORY]: node(TaxonomyKey.NON_COMMUTATIVE_RING_THEORY)
            }),

            /**Lie 代数学 */
            [TaxonomyKey.LIE_ALGEBRA]: node(TaxonomyKey.LIE_ALGEBRA, {
                [TaxonomyKey.LIE_ALGEBRA_REPRESENTATION]: node(TaxonomyKey.LIE_ALGEBRA_REPRESENTATION)
            }),
        })
    }),


    /**プログラミング */
    [TaxonomyKey.PROGRAMMING]: node(TaxonomyKey.PROGRAMMING, {
        [TaxonomyKey.BACKEND]: node(TaxonomyKey.BACKEND),
        [TaxonomyKey.FRONTEND]: node(TaxonomyKey.FRONTEND, {
            [TaxonomyKey.VUE]: node(TaxonomyKey.VUE)
        })
    })
}