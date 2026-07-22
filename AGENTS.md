# AGENTS.md

Codex と Claude Code 向けのプロジェクト固有の運用ガイド。

## 対象範囲

このリポジトリは Bun + Vite + TypeScript を使った Remotion の学習用サンプルです。`src/remotion/` が動画生成のソース、`src/index.tsx` が学習用のブラウザページです。

## 実装

- 動画の時間は秒ではなくフレームで設計する。基本設定は `src/remotion/timeline.ts` の `FPS` とシーン定義を参照する。
- Remotion のプリミティブ（`Composition`、`Sequence`、`useCurrentFrame`、`interpolate`、`spring`）を組み合わせ、フレームごとに決定的に描画できる構成を保つ。
- 外部ファイルを使う場合は `public/` と `staticFile()` を使う。存在しない音声を無条件に読み込まず、デフォルトでは BGM を無効にする。
- 繰り返し行うチェックやレンダリングは `package.json` の scripts に追加する。
- Vite 側の UI を変更する場合は、既存の Base UI コンポーネントと semantic color token を優先する。

## ドキュメント

- AI 向けの指示は日本語で書く。
- 人間向けドキュメントも日本語で書く。
- 新しい Remotion API を使う場合は、公式ドキュメントのリンクを README に追加する。

## 検証

セットアップ完了を主張する前に、次を実行する。

```sh
bun install
bun run check
bunx tsc --noEmit
bun test
bun run build
```

動画ソースを変更した場合は、可能なら `bun run remotion:still` または `bun run remotion:render` も実行する。
