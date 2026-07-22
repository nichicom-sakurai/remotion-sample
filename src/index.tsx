import { ThemeProvider } from "next-themes";
import { createRoot } from "react-dom/client";
import { ThemeMenu } from "@/components/theme-menu";
import "./index.css";

const LESSONS = [
  {
    number: "01",
    title: "時間を読む",
    concept: "useCurrentFrame()",
    description: "現在のフレームを取得し、表示内容を時間に応じて変える。",
  },
  {
    number: "02",
    title: "動きをつくる",
    concept: "interpolate() / spring()",
    description: "数値を別の範囲へ変換し、自然なアニメーションを組み立てる。",
  },
  {
    number: "03",
    title: "時間を分割する",
    concept: "<Sequence />",
    description: "動画をシーンに分け、各コンポーネントを独立して設計する。",
  },
  {
    number: "04",
    title: "データを流し込む",
    concept: "defaultProps",
    description: "タイトルや要点を props にして、同じ型の動画を量産する。",
  },
] as const;

const REFERENCES = [
  {
    label: "Remotion 公式ドキュメント",
    href: "https://www.remotion.dev/docs",
  },
  {
    label: "指定記事: Remotion の使い方",
    href: "https://data-engineering.jp/remotion/",
  },
] as const;

function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="remotion-sample-theme"
    >
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary font-mono text-sm font-bold text-primary-foreground">
              R/
            </span>
            <span className="font-mono text-sm font-semibold tracking-wide">
              remotion-sample
            </span>
          </div>
          <ThemeMenu />
        </header>

        <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pt-20">
          <div className="flex flex-col justify-center">
            <p className="mb-5 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              React × TypeScript × Video
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-foreground lg:text-7xl">
              動画を、コードで
              <span className="block text-muted-foreground">理解する。</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
              Remotion
              の基本概念を、20秒の日本語ショート動画を実際に編集・再生・書き出しながら学ぶためのサンプルです。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <code className="rounded-lg border bg-card px-4 py-3 font-mono text-sm shadow-sm">
                bun run remotion:studio
              </code>
              <code className="rounded-lg border bg-card px-4 py-3 font-mono text-sm shadow-sm">
                bun run remotion:render
              </code>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border bg-slate-950 p-6 text-slate-100 shadow-2xl shadow-slate-950/10">
            <div className="absolute -right-16 -top-16 size-48 rounded-full bg-sky-400/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 size-48 rounded-full bg-violet-400/20 blur-3xl" />
            <div className="relative">
              <div className="mb-10 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>src/remotion/Root.tsx</span>
                <span>20s / 30fps</span>
              </div>
              <pre className="overflow-x-auto font-mono text-sm leading-8 text-slate-300">
                <code>{`<Composition
  id="RemotionSample"
  component={RemotionSample}
  durationInFrames={600}
  fps={30}
  width={1280}
  height={720}
/>`}</code>
              </pre>
              <div className="mt-12 flex items-end gap-1">
                {[38, 68, 48, 82, 56, 94, 72, 45, 78, 60, 88, 52].map(
                  (height) => (
                    <span
                      key={height}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-sky-400/70 to-violet-300/80"
                      style={{ height: `${height}px` }}
                    />
                  ),
                )}
              </div>
              <p className="mt-4 font-mono text-xs text-slate-500">
                each frame is a React render
              </p>
            </div>
          </div>
        </section>

        <section className="border-y bg-card/50">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Learning path
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  まず、この4つを触る
                </h2>
              </div>
              <span className="hidden font-mono text-sm text-muted-foreground sm:block">
                4 concepts / 1 composition
              </span>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2">
              {LESSONS.map((lesson) => (
                <article key={lesson.number} className="bg-background p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-muted-foreground">
                      {lesson.number}
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
                      {lesson.concept}
                    </span>
                  </div>
                  <h3 className="mt-10 text-xl font-semibold">
                    {lesson.title}
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {lesson.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Start here
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              手を動かす順番
            </h2>
            <ol className="mt-8 space-y-4">
              {[
                "bun install で依存関係を入れる",
                "bun run remotion:studio でタイムラインを開く",
                "src/remotion/RemotionSample.tsx を変更する",
                "bun run remotion:render で MP4 を書き出す",
              ].map((step, index) => (
                <li key={step} className="flex items-center gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-sm text-muted-foreground">
                    {index + 1}
                  </span>
                  <code className="font-mono text-sm">{step}</code>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rounded-2xl border bg-card p-7">
            <h2 className="font-semibold">参考資料</h2>
            <div className="mt-5 space-y-3">
              {REFERENCES.map((reference) => (
                <a
                  key={reference.href}
                  className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm transition-colors hover:bg-muted"
                  href={reference.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {reference.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </aside>
        </section>

        <footer className="mx-auto max-w-6xl px-6 pb-10 font-mono text-xs text-muted-foreground lg:px-8">
          Remotion Sample / learn by changing one frame at a time
        </footer>
      </main>
    </ThemeProvider>
  );
}

export default App;

const root = document.getElementById("root");

if (!root) {
  throw new Error("The root element was not found.");
}

createRoot(root).render(<App />);
