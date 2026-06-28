# pnpm の使い方

パッケージマネージャーは **pnpm** を使います。ビルド・テスト・Lint はすべて pnpm スクリプト経由で実行します。

**よく使うコマンド:** `pnpm install`, `pnpm dev`, `pnpm check`, `pnpm run lint`, `pnpm test`, `pnpm build`, `pnpm run knip`, `pnpm add` / `pnpm remove` / `pnpm update`

**ワークフロー:** pull 後は依存関係やロックファイルが変わっている可能性があるため `pnpm install` を実行してください。コードの修正が完了したら必ず `pnpm check` を実行し、エラーが出た場合はすべて修正してから作業を完了としてください。

## よくあるミス

- **npm / yarn を使わない:** `npm` や `yarn` は使用しないでください。パッケージ管理はすべて `pnpm` で行えます。
- **ツールを直接実行しない:** `vitest` や `oxlint` はスクリプト経由で使います。テストは `pnpm test`、Lint は `pnpm run lint` を使用してください。
- **スクリプトの実行:** `package.json` の `scripts` に定義されたコマンドは `pnpm run <name>` または `pnpm <name>` で実行してください。
- **Vitest・Oxlint・Oxfmt・tsdown を直接インストールしない:** これらは Vite+ にラップされています。直接インストールしたり、個別にアップグレードしたりしないでください。
- **単発バイナリは pnpm dlx を使う:** `npx` の代わりに `pnpm dlx` を使用してください。
- **JavaScript モジュールは `vite-plus` からインポートする:** `vite` や `vitest` からは直接インポートせず、プロジェクトの `vite-plus` 依存からインポートしてください。例: `import { defineConfig } from 'vite-plus';` や `import { expect, test, vi } from 'vite-plus/test';`。テストユーティリティのために `vitest` をインストールしてはいけません。
- **型を考慮した Lint:** `oxlint-tsgolint` をインストールする必要はありません。`pnpm run lint:type-aware` がそのまま使えます。

## 補助ツール

`pnpm check` には含まれません。

- **Knip** (`pnpm run knip`) — 未使用のファイル・依存関係・エクスポートを検出します。依存関係の整理やエントリーポイントのリファクタリング時に使用してください（設定は `knip.config.ts`）。
- **react-doctor** (`pnpm run doctor`) — React に特化したヘルスチェックを実行します。スクリプトは `--no-lint` で動作するため、通常の Lint は `pnpm run lint` で行ってください。

## Mantine UI

このプロジェクトは Mantine v9 を使用しています。
コンポーネントや API について不明な場合は以下を参照してください:

- ドキュメント: https://mantine.dev/llms.txt (コンパクト版)
- フル版: https://mantine.dev/llms-full.txt

## データ収集 Skill

`add-company-data` Skill を使ってバッチ単位ごとにデータを追加します。
Skill の指示に従い、J-Quants API または公式情報を優先して確認し、追加後は必ず `pnpm check` と `pnpm test` を実行してください。
