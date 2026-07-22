export const FPS = 30;
export const TOTAL_DURATION_IN_FRAMES = 20 * FPS;

export type LessonScene = {
  id: string;
  label: string;
  title: string;
  body: string;
  from: number;
  durationInFrames: number;
  accent: string;
};

export const LESSON_SCENES = [
  {
    id: "intro",
    label: "01 / INTRO",
    title: "動画をコードでつくる",
    body: "Remotion は React と TypeScript で動画を生成するフレームワークです。",
    from: 0,
    durationInFrames: 90,
    accent: "#a7f3d0",
  },
  {
    id: "hook",
    label: "02 / IDEA",
    title: "タイムラインをデータにする",
    body: "記事のタイトル・要点・CTA をテンプレートへ流し込みます。",
    from: 90,
    durationInFrames: 150,
    accent: "#bfdbfe",
  },
  {
    id: "frame",
    label: "03 / FRAME",
    title: "1フレームずつ描画する",
    body: "useCurrentFrame() で現在位置を読み、画面を計算します。",
    from: 240,
    durationInFrames: 150,
    accent: "#fde68a",
  },
  {
    id: "motion",
    label: "04 / MOTION",
    title: "動きを関数で表現する",
    body: "interpolate と spring で、自然なフェードやスライドをつくります。",
    from: 390,
    durationInFrames: 120,
    accent: "#fecdd3",
  },
  {
    id: "cta",
    label: "05 / NEXT",
    title: "Studio で確認して書き出す",
    body: "コードを変更し、プレビューし、MP4 としてレンダリングします。",
    from: 510,
    durationInFrames: 90,
    accent: "#ddd6fe",
  },
] as const satisfies readonly LessonScene[];

export function progressAtFrame(frame: number, durationInFrames: number) {
  const denominator = Math.max(durationInFrames - 1, 1);
  return Math.min(Math.max(frame / denominator, 0), 1);
}
