---
paths:
  - "components.json"
  - "**/components.json"
  - "vite.config.ts"
  - "src/**"
  - ".claude/skills/shadcn/**"
---

# UI コンポーネント構築の規約

UI 構築(コンポーネント設計・実装)は、デザイン面を `frontend-design` skill、コンポーネント実装面を `shadcn` skill(`.claude/skills/shadcn/`)に委ねる。この2つを組み合わせて使うことを前提とし、個別に手書きの UI 実装を優先しないこと。

- **プリミティブライブラリは Base UI(`@base-ui/react`)を使う。** `components.json` は `base: "base"` を指定済み(Radix UI の `base: "radix"` は選ばない)。`npx shadcn@latest info` の JSON 出力で `base` フィールドを確認できる。
- **shadcn コンポーネントの追加・検索・更新は shadcn CLI 経由で行う。** このリポジトリは Bun ベースのため `bunx --bun shadcn@latest ...` を使う(`npx` / `pnpm dlx` は使わない)。手書きで UI 部品を再実装する前に `npx shadcn@latest search` 相当のコマンドで既存コンポーネント・レジストリを確認する。
- **デザインのトーン&マナー(配色・タイポグラフィ・レイアウトの意図)は `frontend-design` skill の指針に従う。** テンプレート的・没個性的な見た目にしない。
- **ブラウザ向け UI(`src/index.tsx` エントリ)は Vite が dev サーバー・ビルドを担当する。** `bun run dev`(`vite`)、`bun run build`(`vite build` → `dist/web/`)、`bun run preview`(`vite preview`)。`src/index.tsx` は React root をマウントし、`src/components/ui/` の shadcn 生成コンポーネント(Base UI ラッパー)を組み合わせて画面を構築する。`src/index.css` は shadcn が管理する Tailwind CSS 変数ファイルなので直接編集し、新規に作らない。
