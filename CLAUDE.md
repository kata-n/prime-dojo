# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build tool

パッケージマネージャーは **`pnpm`** を使う。ビルド・テスト・Lint は以下の `pnpm` コマンドで実行する。

| Command                      | Purpose                                                   |
| ---------------------------- | --------------------------------------------------------- |
| `pnpm install`               | Install dependencies (run after pull if lockfile changed) |
| `pnpm dev`                   | Dev server with HMR                                       |
| `pnpm build`                 | Production build                                          |
| `pnpm check`                 | Format + lint + type-check                                |
| `pnpm run fix`               | Auto-fix format/lint errors                               |
| `pnpm test`                  | Run tests (Vitest)                                        |
| `pnpm run lint:type-aware`   | Type-aware lint (no extra install needed)                 |
| `pnpm run knip`              | Detect unused files/deps/exports                          |
| `pnpm run doctor`            | React health check                                        |
| `pnpm dlx <pkg>`             | Run a one-off binary (replaces npx)                       |
| `pnpm add / remove / update` | Manage dependencies                                       |

**After editing, always run `pnpm check` and fix all errors before marking work done.**

Import from `vite-plus` and `vite-plus/test`, not from `vite` or `vitest` directly.

## Architecture

Prime Dojo は **TanStack Start** SSR アプリ（React 19、TypeScript）。Netlify へデプロイ。ファイルベースルーティングは `src/routes/` 配下。

### Routes

| Route             | Purpose                                           |
| ----------------- | ------------------------------------------------- |
| `/`               | Home — モード選択                                 |
| `/company`        | 会社図鑑 — 会社名・業種・規模区分で絞り込み       |
| `/company/$code`  | 会社詳細                                          |
| `/quiz/sector`    | 業種当てクイズ — 会社名を見て業種を当てる         |
| `/sector-checker` | 業種チェッカー — 業種を選んで属する企業一覧を表示 |

### Data layer

- `src/data/companies/types.ts` — `CompanyRecord` 型と `Sector33` / `Sector17` 型定義
- `src/data/companies/batch-*.ts` — プライム市場企業データをバッチ単位の静的配列で保持
- `src/data/companies/index.ts` — 全バッチを結合してエクスポート
- `src/data/load-company-data.ts` — dynamic import で lazy-load（会社図鑑・クイズルートに入るときだけ読む）

### Key conventions

- **No default exports** in component/utility files (enforced by lint). Only `src/router.tsx` and `*.config.ts` are exempt.
- `src/routeTree.gen.ts` は TanStack Router が自動生成 — 手動編集禁止。最初に `pnpm dev` を実行して生成する。
- カスタムテーマカラーは `src/theme.ts` で定義（`navyBlue`・`warmGold`・`mintSuccess`・`coralError`）。
- React Compiler 有効（Babel preset）。自動メモ化を壊すパターンは避ける。

### Branch workflow

```
feature/* → develop → main → Netlify production
```

## Mantine UI

Mantine v9 を使用。MCP サーバーツール（`list_items`、`get_item_doc`、`get_item_props`、`search_docs`）でコンポーネントや API を調べる。

## Domain language

`CONTEXT.md` の用語を一貫して使うこと:

- **業種** — 東証33業種分類（not「分野」「カテゴリ」）
- **証券コード** — 4桁の識別コード（not「株コード」）
- **事業ヒント** — AI生成の一言説明（not「説明文」）
- **業種当てクイズ** / **業種チェッカー** / **会社図鑑** — 各モードの正式名称
- **Prime Market Dataset** — 静的 TypeScript として同梱されたデータ全体
