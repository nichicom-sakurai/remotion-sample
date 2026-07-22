import type { CSSProperties, FC } from "react";
import {
  AbsoluteFill,
  Html5Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LESSON_SCENES, type LessonScene, progressAtFrame } from "./timeline";

export type RemotionSampleProps = {
  title: string;
  points: string[];
  cta: string;
  withBgm: boolean;
};

const glassStyle: CSSProperties = {
  background: "rgba(15, 23, 42, 0.58)",
  border: "1px solid rgba(226, 232, 240, 0.15)",
  borderRadius: 18,
  boxShadow: "0 24px 80px rgba(2, 6, 23, 0.28)",
  padding: "34px 44px",
};

function SceneContent({
  index,
  points,
  scene,
}: {
  index: number;
  points: string[];
  scene: LessonScene;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = progressAtFrame(frame, scene.durationInFrames);
  const entry = spring({
    frame,
    fps,
    config: { damping: 18, mass: 0.8, stiffness: 120 },
  });
  const opacity = interpolate(progress, [0, 0.12, 0.82, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(entry, [0, 1], [48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        opacity,
        padding: 96,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div style={{ ...glassStyle, maxWidth: 1000 }}>
        <div
          style={{
            alignItems: "center",
            color: scene.accent,
            display: "flex",
            fontSize: 18,
            fontWeight: 700,
            gap: 12,
            letterSpacing: "0.12em",
            marginBottom: 24,
          }}
        >
          <span
            style={{
              background: scene.accent,
              borderRadius: "50%",
              display: "inline-block",
              height: 10,
              width: 10,
            }}
          />
          {scene.label}
        </div>
        <div
          style={{ fontSize: 58, fontWeight: 800, letterSpacing: "-0.04em" }}
        >
          {scene.title}
        </div>
        <div
          style={{
            color: "#cbd5e1",
            fontSize: 25,
            lineHeight: 1.6,
            marginTop: 24,
          }}
        >
          {scene.body}
        </div>
        {scene.id === "hook" ? (
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            {points.map((point) => (
              <div
                key={point}
                style={{
                  background: "rgba(191, 219, 254, 0.12)",
                  border: "1px solid rgba(191, 219, 254, 0.25)",
                  borderRadius: 12,
                  color: "#dbeafe",
                  fontSize: 18,
                  padding: "12px 16px",
                }}
              >
                {point}
              </div>
            ))}
          </div>
        ) : null}
        {scene.id === "frame" ? (
          <div
            style={{
              background: "#020617",
              border: "1px solid rgba(253, 230, 138, 0.25)",
              borderRadius: 12,
              color: "#fde68a",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 24,
              marginTop: 30,
              padding: "18px 22px",
            }}
          >
            const frame = useCurrentFrame();
          </div>
        ) : null}
        {scene.id === "motion" ? (
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            {["interpolate", "spring", "Sequence"].map((concept) => (
              <span
                key={concept}
                style={{
                  background: "rgba(254, 205, 211, 0.14)",
                  border: "1px solid rgba(254, 205, 211, 0.28)",
                  borderRadius: 999,
                  color: "#fecdd3",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 19,
                  padding: "10px 16px",
                }}
              >
                {concept}
              </span>
            ))}
          </div>
        ) : null}
        {scene.id === "cta" ? (
          <div
            style={{
              color: "#ddd6fe",
              fontSize: 24,
              fontWeight: 700,
              marginTop: 30,
            }}
          >
            {index + 1}. {"<Composition />"} → Studio → MP4
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
}

export const RemotionSample: FC<RemotionSampleProps> = ({
  cta,
  points,
  title,
  withBgm,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const overallProgress = progressAtFrame(frame, durationInFrames);

  return (
    <AbsoluteFill
      style={{
        color: "#f8fafc",
        fontFamily:
          "Arial, 'Hiragino Sans', 'Yu Gothic', 'Noto Sans JP', sans-serif",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 82% 16%, rgba(56, 189, 248, 0.2), transparent 34%), radial-gradient(circle at 12% 90%, rgba(168, 85, 247, 0.2), transparent 32%), #020617",
      }}
    >
      {withBgm ? (
        <Html5Audio src={staticFile("bgm.mp3")} volume={0.18} />
      ) : null}

      <div
        style={{
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
          left: 48,
          position: "absolute",
          right: 48,
          top: 38,
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.08em" }}>
          {title.toUpperCase()}
        </div>
        <div
          style={{
            color: "#94a3b8",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 18,
          }}
        >
          frame {String(frame).padStart(3, "0")} / {durationInFrames - 1}
        </div>
      </div>

      <div
        style={{
          bottom: 44,
          left: 48,
          position: "absolute",
          right: 48,
          zIndex: 2,
        }}
      >
        <div
          style={{
            background: "rgba(148, 163, 184, 0.2)",
            borderRadius: 999,
            height: 6,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "linear-gradient(90deg, #a7f3d0, #bfdbfe, #ddd6fe)",
              borderRadius: 999,
              height: "100%",
              transform: `scaleX(${overallProgress})`,
              transformOrigin: "left center",
            }}
          />
        </div>
        <div
          style={{
            color: "#94a3b8",
            display: "flex",
            fontSize: 16,
            justifyContent: "space-between",
            marginTop: 12,
          }}
        >
          <span>{LESSON_SCENES[0].label}</span>
          <span>{cta}</span>
          <span>{LESSON_SCENES.at(-1)?.label}</span>
        </div>
      </div>

      {LESSON_SCENES.map((scene, index) => (
        <Sequence
          key={scene.id}
          from={scene.from}
          durationInFrames={scene.durationInFrames}
        >
          <SceneContent index={index} points={points} scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
