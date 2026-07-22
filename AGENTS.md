# AGENTS.md

Codex と Claude Code 向けのプロジェクト固有の運用ガイド。

## 対象範囲

このリポジトリは Bun + Vite + TypeScript 上で、Base UI(`@base-ui/react`)を shadcn CLI 経由で組み合わせたサンプル画面(`src/index.tsx`)を提供する。

## ドキュメント

- このファイルを含む AI 向けの指示は日本語で書く。
- 人間向けドキュメントも日本語で書く。

## 実装

- このプロジェクトは `bun-ts-template` をベースにしている。プロジェクト固有の必要性が明示されない限り、Bun、TypeScript、Biome、cspell、lefthook、mise の規約をコピー元のテンプレートに揃える。
- 繰り返し行うチェックは package script として追加する。その場限りの手順を避ける。
- `src/index.tsx` はブラウザ向けの Base UI サンプル画面のエントリで、Vite(`bun run dev` / `bun run build` / `bun run preview`)がビルドを担当する。UI を構築・拡張する際は、デザインの方向性に `frontend-design` skill を、コンポーネント実装に `shadcn` skill(`.claude/skills/shadcn/`)を使い、プリミティブライブラリは Radix UI ではなく Base UI(`components.json` の `base: "base"`)を対象とする。詳細は `.claude/rules/ui-components.md` を参照。

## 検証

- リポジトリのセットアップが完了したと主張する前に、`bun install`、`bun run check`、`bunx tsc --noEmit`、`bun run build`(Vite ビルド)を実行する。
- `src/` の UI を変更した場合は、`bun run dev` で dev サーバーを起動し、ブラウザで実際に画面を確認してから完了と報告する。
