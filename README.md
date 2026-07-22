# Remotion Sample

React と TypeScript で動画を生成する Remotion を学ぶためのサンプルリポジトリです。
20秒・1280×720・30fps の日本語ショート動画を題材に、タイムライン、フレーム単位の描画、アニメーション、音声、レンダリングを確認できます。

## セットアップ

```sh
bun install
```

## AI agent setup

Remotion 公式の Agent Skills を Codex / Claude Code 用に導入済みです。

- `.agents/skills/`: Codex 用
- `.claude/skills/`: Claude Code 用
- `skills-lock.json`: `remotion-dev/skills` の取得元とスキルごとのハッシュ

主なスキルは `remotion-video-workflow`、`remotion-best-practices`、`remotion-create`、`remotion-markup`、`remotion-render`、`remotion-docs` です。新しい動画は `remotion-video-workflow` を使うと、質問に回答しながら企画・絵コンテ確認・実装・書き出しまで進められます。公式スキルを更新する場合は次を実行します。

```sh
bun run skills:update
```

Claude Code の plugin は user scope の設定です。公式手順は次のとおりです。

```sh
claude plugin marketplace add remotion-dev/claude-code-plugin
claude plugin install remotion@remotion
```

Codex plugin は ChatGPT デスクトップアプリの Plugins タブで `Remotion` を検索して有効化します。プロジェクト内の Agent Skills と Codex plugin は別の設定です。

詳細は [Remotion の AI ガイド](https://www.remotion.dev/docs/ai/) を参照してください。

Remotion Studio を起動します。

```sh
bun run remotion:studio
```

ブラウザで Studio が起動したら、`RemotionSample` を選択してください。コードを変更するとプレビューへ反映されます。

## 動画を書き出す

MP4 を `out/remotion-sample.mp4` に書き出します。

```sh
bun run remotion:render
```

静止画を書き出す場合は、次のコマンドを使います。

```sh
bun run remotion:still
```

## 学習ポイント

| 概念 | 参照先 | 学ぶこと |
| --- | --- | --- |
| `Composition` | `src/remotion/Root.tsx` | 動画の ID、サイズ、fps、尺を定義する |
| `useCurrentFrame()` | `src/remotion/RemotionSample.tsx` | 現在のフレームを取得する |
| `interpolate()` | `src/remotion/RemotionSample.tsx` | フレームを opacity や位置へ変換する |
| `spring()` | `src/remotion/RemotionSample.tsx` | バネのような自然な動きをつくる |
| `Sequence` | `src/remotion/RemotionSample.tsx` | シーンごとに時間を分割する |
| `defaultProps` | `src/remotion/Root.tsx` | データを差し替え可能な動画にする |

最初は `src/remotion/timeline.ts` の `from` と `durationInFrames` を変更し、Studio のタイムラインでシーンの開始位置を確認するのがおすすめです。

## BGM を試す

音声ファイルを `public/bgm.mp3` として配置し、`src/remotion/Root.tsx` の `withBgm` を `true` に変更すると、`Html5Audio` の読み込みを確認できます。

音声ファイルはリポジトリへコミットせず、利用許諾を確認した素材を使ってください。

## ブラウザ用の学習ページ

Remotion の概念と実行コマンドは Vite のブラウザページでも確認できます。

```sh
bun run dev
```

## 参考資料

- [Remotion 公式ドキュメント](https://www.remotion.dev/docs)
- [useCurrentFrame()](https://www.remotion.dev/docs/use-current-frame)
- [interpolate()](https://www.remotion.dev/docs/interpolate)
- [`<Sequence />`](https://www.remotion.dev/docs/sequence)
- [指定記事: Remotionとは？Codexでショート動画を作る方法](https://data-engineering.jp/remotion/)

## チェック

```sh
bun run check
bunx tsc --noEmit
bun test
bun run build
```
