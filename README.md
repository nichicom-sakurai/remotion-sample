# Base UI React Sample

Bun + Vite + TypeScript 上で、Tailwind CSS v4 と Base UI(`@base-ui/react`)を shadcn CLI 経由で組み合わせたサンプル画面です。

## 使用技術

- [Bun](https://bun.sh/) — ランタイム / パッケージマネージャー
- [Vite](https://vite.dev/) — dev サーバー / ビルド
- [React](https://react.dev/) + TypeScript
- [Base UI](https://base-ui.com/) — ヘッドレス UI プリミティブ
- [shadcn](https://ui.shadcn.com/) — コンポーネントの追加・管理
- [Tailwind CSS v4](https://tailwindcss.com/) + [Biome](https://biomejs.dev/)

## セットアップ

```sh
mise run bootstrap
bun run dev
```

`bun run dev` で dev サーバーが起動し、ブラウザでコンポーネントのサンプル画面を確認できます。
起動ポートは `http://localhost:5177/` に固定しています。ポートが使用中の場合は別ポートへ切り替えず、起動に失敗します。
表示状態は URL と同期されます。コンポーネント一覧は `/components/actions` のようにカテゴリ別、画面パターンは `/screens` または `/screens/dashboard` のように画面別のパスで直接開けます。

## スクリプト

| コマンド | 内容 |
| --- | --- |
| `bun run dev` | Vite dev サーバーを `http://localhost:5177/` で起動 |
| `bun run build` | `dist/web/` に本番バンドルを生成 |
| `bun run preview` | ビルド済みバンドルを `http://localhost:4177/` で確認 |
| `bun run check` / `check:fix` | Biome によるフォーマット・lint |
| `bun run clean` | `node_modules` / `dist` を削除 |

## コンポーネントの追加

```sh
bunx --bun shadcn@latest add <component>
```

詳細は `.claude/rules/ui-components.md` を参照してください。
