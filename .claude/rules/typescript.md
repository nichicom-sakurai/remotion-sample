---
paths:
  - "tsconfig.json"
  - "**/tsconfig.json"
  - "**/*.ts"
  - "**/*.tsx"
---

# tsconfig.json の規約

ルートの `tsconfig.json` は常に `strict` を有効にしている。これを緩めないこと(`any` への設定上の逃げ道を作らず、型そのものを直す)。

- **`noEmit: true` は意図的な設定。** この設定は型チェックとエディタ補完のためだけに存在し、`bunx tsc --noEmit` で実行する(lefthook の pre-commit フックにも組み込み済み、`git-hooks.md` 参照)。本番用バンドルの生成は `tsc` ではなく別途 `bun build`(`build` スクリプト、`bun.md` 参照)が担う。`tsc` に出力させるために `noEmit` を反転させないこと。
- **どこもかしこも ESNext**(`lib` / `module` / `target`)で、`moduleResolution` は `"bundler"`。ダウンレベル変換を気にせず、モダンな構文(トップレベル await、`Array` / `Object` のネイティブメソッドなど)を書いてよい。
- **ルートの `compilerOptions.types` は明示的に `["bun"]` を指定している。** `include`/`files` を持つ `tsconfig.json` では TypeScript が `node_modules/@types` 配下を自動収集しない環境があり、指定を外すと `console` などの Bun/Node グローバル型が解決できず `bunx tsc --noEmit` が失敗する。「指定しなくても動くはず」という前提で削らないこと。
- **`tools/tsconfig.json` はルート設定を `extends` し、独自の `include: ["**/*.ts"]` だけを追加している。** `types: ["bun"]` はルートから継承されるため再指定しない。`tools/` 配下のスクリプトは Bun 固有のグローバル(`Bun.spawnSync`、`Bun.file`)を使うが、ルート設定の `include: ["src/**/*"]` ではカバーされないため `include` のみ上書きしている。新しいトップレベルディレクトリに独自の `.ts` を追加する場合も、ルートの `include` を広げるのではなく、この extend + スコープ限定パターンを踏襲する。
- **`skipLibCheck` / `esModuleInterop` / `allowSyntheticDefaultImports` はサードパーティ依存との互換性のために設定している。** 「より厳格にする」ためにこれらを無効化しないこと。サードパーティの `.d.ts` に対するビルドが壊れるだけである。
