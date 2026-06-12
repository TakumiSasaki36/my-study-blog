import type { PostFrontmatter, PostIndexItem } from "./types";
import { TaxonomyKey } from "./taxonomy/taxonomyKey";
import { TaxonomyTree } from "./taxonomy/taxonomy";
import { resolveTaxonomyLabels } from "./taxonomy/resolveTaxonomyLabels";

/**
 * ✅ 一覧用：meta.ts を収集する（MDX raw は使わない）
 */
const metaModules = import.meta.glob("/src/content/posts/**/*.meta.ts", {
    eager: true,
    import: "default",
}) as Record<string, PostFrontmatter>;

/**
 * ✅ 詳細用：MDX を収集する（これは今まで通り）
 */
export const postComponentModules = import.meta.glob("/src/content/posts/**/*.mdx");

type ValidationResult = { ok: true } | { ok: false; message: string };

/**
 * taxonomyPath が TaxonomyTree に沿っているか親子制約チェック
 */
function validateTaxonomyPath(path: string[]): ValidationResult {
    if (path.length === 0) {
        return { ok: false, message: "taxonomy is empty" };
    }

    const rootKey = path[0] as TaxonomyKey;
    const root = TaxonomyTree[rootKey];
    if (!root) {
        return { ok: false, message: `Unknown taxonomy root: "${path[0]}"` };
    }

    let current = root;
    for (let i = 1; i < path.length; i++) {
        const key = path[i] as TaxonomyKey;
        const next = current.children?.[key];
        if (!next) {
            const parent = path[i - 1];
            const allowed = current.children ? Object.keys(current.children).join(",") : "(none)";
            return {
                ok: false,
                message: `Invalid taxonomyPath: "${parent}" cannot have child "${path[i]}". Allowed: ${allowed}`,
            };
        }
        current = next;
    }

    return { ok: true };
}

/**
 * frontmatter の必須項目チェック（meta.ts でも念のため）
 */
function validateFrontmatter(fm: Partial<PostFrontmatter>, filePath: string): PostFrontmatter {
    const missing: string[] = [];
    if (!fm.id) missing.push("id");
    if (!fm.title) missing.push("title");
    if (!fm.date) missing.push("date");
    if (!fm.domain) missing.push("domain");
    if (!fm.taxonomy) missing.push("taxonomy");

    if (missing.length) {
        throw new Error(`[postIndex] Missing frontmatter fields: ${missing.join(",")} in ${filePath}`);
    }

    return fm as PostFrontmatter;
}

/**
 * postIndex 本体：全記事の index を生成（meta.ts から）
 */
export const postIndex: PostIndexItem[] = Object.entries(metaModules)
    .map(([filePath, fm]) => {
        const safe = validateFrontmatter(fm, filePath);

        // 下書き中の記事は表示しない
        if (safe.draft) return null;

        const v = validateTaxonomyPath(safe.taxonomy);
        if (!v.ok) {
            throw new Error(`[postIndex] taxonomy invalid in ${filePath}: ${v.message}`);
        }

        const item: PostIndexItem = {
            ...safe,
            href: `/posts/${safe.id}`,
            taxonomyLabels: resolveTaxonomyLabels(safe.taxonomy as TaxonomyKey[]),
            tags: safe.tags ?? [],
            pdfs: safe.pdfs ?? [],
        };

        return item;
    })
    .filter((x): x is PostIndexItem => x !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));