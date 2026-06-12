import { defineConfig, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

/**
 * 本番ビルドにのみ Content-Security-Policy の meta タグを注入する。
 * （開発サーバーは React Fast Refresh が inline script を使うため対象外）
 * GitHub Pages はカスタム HTTP ヘッダーを設定できないので meta タグで代用する。
 * 注意: style の 'unsafe-inline' は KaTeX とインラインスタイルのために必要。
 */
function injectCspPlugin(): PluginOption {
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");

  return {
    name: "inject-csp",
    apply: "build",
    transformIndexHtml() {
      return [
        {
          tag: "meta",
          attrs: { "http-equiv": "Content-Security-Policy", content: csp },
          injectTo: "head-prepend",
        },
      ];
    },
  };
}

export default defineConfig({
  // GitHub Pages（https://<ユーザー名>.github.io/my-study-blog/）配信用のサブパス
  base: "/my-study-blog/",
  plugins: [
    injectCspPlugin(),
    react(),
    mdx({
      remarkPlugins: [remarkGfm, remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  ],
});