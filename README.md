# Portfolio

[yumazak](https://github.com/yumazak) のポートフォリオサイト。1ページの静的な Markdown 風サイトです。

## Stack

- [Void](https://void.cloud/) — ページ（pages / islands）と静的サイト生成
- [React](https://react.dev/) — ページと Ask AI ドロップダウン（island）
- TypeScript
- pnpm
- [Vite+](https://viteplus.dev/) — lint / format / 型チェック（Oxlint / Oxfmt）と Git hooks

## Setup

```bash
pnpm install
pnpm dev
```

Node のバージョンは `.node-version`（24.22.1）に合わせてください。

## Scripts

| Command             | Description                       |
| ------------------- | --------------------------------- |
| `pnpm dev`          | 開発サーバーを起動                |
| `pnpm build`        | `dist/client/` に静的サイトを生成 |
| `pnpm preview`      | ビルド結果をプレビュー            |
| `pnpm lint`         | `vp lint` で lint                 |
| `pnpm lint:fix`     | `vp lint` で自動修正              |
| `pnpm format`       | `vp fmt` で整形                   |
| `pnpm format:check` | 整形差分を確認                    |

## Hooks

`pnpm install` 時の `prepare`（`vp config`）で Vite+ の Git hooks が入ります。hook 本体は `.vite-hooks/`、staged の設定は `vite.config.ts` の `staged` にあります。手動で入れ直す場合:

```bash
pnpm exec vp hooks enable
```

- pre-commit: `vp staged`（ステージしたファイルに `vp check --fix`）
- pre-push: `pnpm outdated`（更新があっても push は継続）/ `pnpm audit`（脆弱性があれば push を停止）

## Structure

```text
pages/
  layout.tsx          # 共通レイアウト
  index.island.tsx    # 名前・Ask AI ドロップダウン・Links
  404.island.tsx      # 404 ページ
src/
  components/         # Ask AI ドロップダウン (React, island)
  styles/global.css   # ページと dropdown のスタイル
void.config.ts        # 静的出力・head（title / meta / link）
public/
  about.md        # AI 向けの詳細プロフィール
  llms.txt          # llms.txt 形式の入口
                      # favicon など
```

## AI

- `public/about.md` が AI エージェント向けの詳細プロフィール（HTML ページは名前とリンクのみ）
- `public/llms.txt` から `about.md` を参照
- Ask AI は `https://yumazak.dev/about.md` を読むプロンプトで各サービスを開く
- `<link rel="alternate" type="text/markdown">` でも about.md を公開（`void.config.ts` の `head`）
- about.md は `public/_headers` で `text/markdown; charset=utf-8` を指定して配信

## Content

- AI 向けの詳細情報を更新する: `public/about.md`
- トップページの表示を更新する: `pages/index.island.tsx`

職歴の詳細は private リポジトリの `assistant` を正とし、公開可能な範囲だけをこのリポジトリに反映する。

## Deploy

公開 URL: **https://yumazak.dev/**

Cloudflare Workers の `about` で、静的アセットのみを配信します（Worker のコードはなし）。`main` への push で Workers Builds がビルドとデプロイを行います。

- 設定: `cloudflare.config.ts`（Worker 名・カスタムドメイン・404 の扱い）
- Build command: `pnpm build`
- Deploy command: `pnpm exec cf deploy ./dist/client`
- ヘッダー: `public/_headers`（about.md の charset と `/assets/*` の長期キャッシュ）
- Node: `.node-version`（24.22.1）
- カスタムドメイン: `yumazak.dev`（デプロイ時に `cloudflare.config.ts` の `domains` から適用）
- 旧 Cloudflare Pages プロジェクト `about` は自動デプロイを止めて残してある（ロールバック用）
- CLI: `cf builds workers get <worker-id>` / `cf builds list`

手元からデプロイする場合:

```bash
pnpm build && pnpm exec cf deploy ./dist/client
```
