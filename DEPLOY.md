# 公開手順（GitHub Pages）

このブログを GitHub Pages で安全に公開するための手順と、施したセキュリティ対策のまとめ。

## 構成

- ホスティング: GitHub Pages（無料・HTTPS 自動）
- デプロイ: GitHub Actions（`.github/workflows/deploy.yml`）。`main` ブランチに push すると自動でビルド & 公開される
- 公開 URL: `https://<GitHubユーザー名>.github.io/my-study-blog/`

## 初回公開の手順

```powershell
# 1. GitHub にログイン（ブラウザが開く）
gh auth login

# 2. コミットの名前・メールを設定（メールは GitHub の noreply を推奨）
#    noreply アドレスは GitHub > Settings > Emails に表示される
#    （例: 12345678+username@users.noreply.github.com）
git config --global user.name "<名前>"
git config --global user.email "<ID>+<ユーザー名>@users.noreply.github.com"

# 3. 初回コミット & リポジトリ作成 & push（my-study-blog フォルダで実行）
git commit -m "Initial public release (profile temporarily disabled)"
gh repo create my-study-blog --public --source . --push
```

push すると Actions が走り、数分で上記 URL に公開される。
進行状況は `gh run watch` か、GitHub のリポジトリ → Actions タブで確認できる。

> **注意**: GitHub Free では GitHub Pages は public リポジトリのみ。
> ソースコードも全世界に公開される前提でコミットすること。

## 2回目以降の更新

```powershell
git add -A
git commit -m "変更内容"
git push
```

## セキュリティ対策（実施済み）

| 対策 | 内容 |
|---|---|
| 個人情報の除外 | Profile 関連ファイル（氏名・出身地・学歴・写真）は `.gitignore` で **リポジトリ自体から除外**。バンドルにも含まれないことを検証済み |
| CSP | ビルド時に `Content-Security-Policy` の meta タグを注入（`vite.config.ts` の `injectCspPlugin`）。外部スクリプトの実行や意図しない外部送信をブロック |
| Referrer-Policy | `strict-origin-when-cross-origin`（`index.html`） |
| メール非公開 | コミットには GitHub の noreply アドレスを使用 |
| CI 権限の最小化 | ワークフローの `GITHUB_TOKEN` は read + Pages デプロイのみ |
| 依存パッケージ | 公開後はリポジトリの Settings → Security → Dependabot を有効化推奨 |

## Profile ページの一時非公開について

現在 Profile ページは非公開。以下の 3 か所で無効化している:

1. **ルート**: `src/App.tsx` — `/profile` のルートと import をコメントアウト。未定義 URL は `/` へリダイレクト
2. **ナビゲーション**: 各ページの `consts.ts`（home-page / post-page / post-detail / book-page）で Profile リンクをコメントアウト
3. **git 除外**: `.gitignore` で以下を除外（ファイルはローカルにのみ存在）
   - `src/pages/profile-page/`
   - `src/features/profile/`
   - `public/images/profile/`
   - `public/images/header/Matumae_azisai.jpg`

### 再公開するときの手順

1. `.gitignore` から上記 4 行を削除する **前に**、`src/pages/profile-page/consts.ts` の内容（氏名・出身地・学歴など）を「全世界に公開してよいか」見直す
2. `.gitignore` の該当行を削除
3. `src/App.tsx` の import とルートのコメントを外す
4. 各 `consts.ts` の Profile リンクのコメントを外す
5. `pnpm build` してから `Select-String -Path dist/assets/*.js -Pattern "<公開したくない文字列>"` で確認
6. commit & push

## ローカル開発

```powershell
pnpm dev      # 開発サーバー（http://localhost:5173/my-study-blog/）
pnpm build    # 本番ビルド
pnpm preview  # ビルド結果の確認（http://localhost:4173/my-study-blog/）
```

`vite.config.ts` の `base: "/my-study-blog/"` により、開発時もサブパス付き URL になる点に注意。
サイト内のリンク・画像は `src/shared/lib/withBase.ts` の `withBase()` を通して base を付与している。
新しいコンポーネントで `/images/...` などの絶対パスを使う場合も `withBase()` を通すこと。
