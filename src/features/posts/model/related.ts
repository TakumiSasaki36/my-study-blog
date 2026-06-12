import type { PostIndexItem } from "./types";
import type { TaxonomyKey } from "./taxonomy/taxonomyKey";

function commonPrefixLength(a: TaxonomyKey[], b: TaxonomyKey[]) {
    const n = Math.min(a.length, b.length);
    let i = 0;
    for (; i < n; i++) {
        if (a[i] !== b[i]) break;
    }
    return i;
}

function countTagMatches(a: string[], b: string[]) {
    if (a.length === 0 || b.length === 0) return 0;
    const setB = new Set(b);
    let cnt = 0;
    for (const t of a) if (setB.has(t)) cnt++;
    return cnt;
}

export type RelatedPost = {
    post: PostIndexItem;
    score: number;
    reason: "taxonomy" | "tag";
    commonPrefix: number;
    tagMatches: number;
};

/**
 * 関連記事を返す
 * - taxonomyの近さ（共通prefix長）を強く評価
 * - tags一致数も評価
 */
export function getRelatedPosts(
    current: PostIndexItem,
    all: PostIndexItem[],
    limit = 6
): RelatedPost[] {
    const curPath = current.taxonomy as TaxonomyKey[];
    const curTags = current.tags ?? [];

    const candidates: RelatedPost[] = all
        .filter((p) => p.id !== current.id)
        .map((p) => {
            const path = p.taxonomy as TaxonomyKey[];
            const common = commonPrefixLength(curPath, path);
            const tagMatches = countTagMatches(curTags, p.tags ?? []);

            // スコア設計：taxonomyを強め（共通prefix * 100）＋タグ一致 * 10
            const score = common * 100 + tagMatches * 10;

            const reason: RelatedPost["reason"] =
                common >= 2 ? "taxonomy" : tagMatches > 0 ? "tag" : "tag";

            return {
                post: p,
                score,
                reason,
                commonPrefix: common,
                tagMatches,
            };
        })
        // 近さもタグ一致も0のものは落とす（ノイズ削減）
        .filter((x) => x.commonPrefix > 0 || x.tagMatches > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

    return candidates;
}