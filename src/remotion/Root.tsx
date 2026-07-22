import type { FC } from "react";
import { Composition } from "remotion";
import { RemotionSample, type RemotionSampleProps } from "./RemotionSample";
import { FPS, TOTAL_DURATION_IN_FRAMES } from "./timeline";

const defaultProps: RemotionSampleProps = {
  title: "Remotion Sample",
  points: [
    "Reactで動画をつくる",
    "フレームで動きを制御する",
    "データから量産する",
  ],
  cta: "まずは Remotion Studio を起動してみよう",
  withBgm: false,
};

export const RemotionRoot: FC = () => {
  return (
    <Composition
      id="RemotionSample"
      component={RemotionSample}
      durationInFrames={TOTAL_DURATION_IN_FRAMES}
      fps={FPS}
      width={1280}
      height={720}
      defaultProps={defaultProps}
    />
  );
};
