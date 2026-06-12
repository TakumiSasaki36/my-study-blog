/**
 * GitHub Pages のようなサブパス配信（base が "/" 以外）に対応するため、
 * サイト内の絶対パス（"/images/..." や "/posts" など）に Vite の base を付与する。
 * 外部 URL（https://...）やデータ URI はそのまま返す。
 */
export function withBase(path: string): string;
export function withBase(path?: string): string | undefined;
export function withBase(path?: string): string | undefined {
    if (!path) return path;
    if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) || path.startsWith("data:") || path.startsWith("#")) {
        return path;
    }
    if (!path.startsWith("/")) return path;
    return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}
