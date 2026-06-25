import React from "react";
import { Composition } from "remotion";
import { ChatVideo } from "./ChatVideo";
import {
  ChatVideoProps,
  DEFAULT_OPTIONS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  VoicedMessage,
} from "../lib/types";
import { buildTimeline } from "../lib/timeline";

const demoMessages: VoicedMessage[] = [
  { id: "1", side: "left", text: "Бро, ты видел что вчера было?", audioUrl: null, durationSeconds: 1.8 },
  { id: "2", side: "right", text: "Нет, рассказывай 👀", audioUrl: null, durationSeconds: 1.4 },
  { id: "3", side: "left", text: "Я съел последний кусок пиццы...", audioUrl: null, durationSeconds: 2.2 },
  { id: "4", side: "right", text: "ТЫ ЧТО СДЕЛАЛ?!", audioUrl: null, durationSeconds: 1.6 },
];

const { items, durationInFrames } = buildTimeline(demoMessages, DEFAULT_OPTIONS);

const demoProps: ChatVideoProps = {
  theme: "dark",
  header: {
    name: "Спанч Боб",
    subtitle: "в сети",
    avatarUrl: null,
    avatarColor: "#f2c14e",
  },
  fps: DEFAULT_OPTIONS.fps,
  appearMs: DEFAULT_OPTIONS.appearMs,
  items,
  durationInFrames,
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChatVideo"
      component={ChatVideo}
      durationInFrames={durationInFrames}
      fps={DEFAULT_OPTIONS.fps}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      defaultProps={demoProps}
      calculateMetadata={({ props }) => ({
        durationInFrames: props.durationInFrames,
        fps: props.fps,
        width: VIDEO_WIDTH,
        height: VIDEO_HEIGHT,
      })}
    />
  );
};
