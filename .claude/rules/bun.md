---
paths:
  - "package.json"
  - "**/package.json"
  - "bunfig.toml"
  - "**/bunfig.toml"
  - "bun.lock"
---

# Bun の規約

Bun がこのリポジトリの唯一のランタイム・パッケージマネージャーである。`src/index.tsx` の Base UI サンプル画面(ブラウザ向け UI)は Vite が dev サーバー・ビルドを担当し(`ui-components.md` 参照)、それ以外(`scripts/` / `tools/` のスクリプト、Biome、cspell、lefthook)は Bun が直接実行する。

- **バージョンは完全固定のみ。** `bunfig.toml` の `install.exact = true` により、`bun add` / `bun install` は `package.json` に `^` を付けない完全固定バージョンを書き込む。手動で caret 範囲に戻さないこと。
- **`bun.lock` はコミット対象であり、`package.json` と常に同期させる。** 依存関係を変更したら `bun install` を実行し、同じ変更の中で更新されたロックファイルもコミットする。
- **スクリプトがエントリーポイント。** `dev`(`vite` — dev サーバーを起動し、ブラウザで Base UI サンプル画面を確認できる)、`build`(`vite build` — `dist/web/` に本番バンドルを生成)、`preview`(`vite preview` — ビルド済みバンドルをローカルで確認)、`check` / `check:fix`(Biome、`biome.md` 参照)、`clean`(`git clean -xdf node_modules dist`、`tools/clean.sh` から `mise run clean` 経由でも呼ばれる)。`dist/` は gitignore 対象でコミットしない。繰り返し使うコマンドは、別の場所にアドホックなシェルワンライナーとして書くのではなく、ここにスクリプトとして追加する。
- **`clean` が消せるのは未追跡 / gitignore 対象のパス(`node_modules`、`dist`)だけ。** `git clean` は追跡済み(コミット済み)ファイルを絶対に削除しないため、`bun.lock` をここに含めてはいけない。`bun.lock` は意図的にコミットする対象であり(上記 `bun.lock` の項目を参照)、含めても最初にコミットされた瞬間から git clean に黙って無視されるだけである。
- **Bun のバージョン自体は `mise.toml` で固定する(ここでは固定しない、`mise.md` 参照)。** `package.json` に `engines` フィールドを追加しないこと。第二の正になり、乖離し得る。
- **現状は単一パッケージ。** `package.json` に `workspaces` フィールドは無い。将来 Bun workspace(複数の `packages/*/package.json`)に成長した場合も、`mise.md` の方針どおりツールチェーンはルートの `mise.toml` に統一したままにする。
