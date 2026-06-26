import React from "react";
import { Composition } from "remotion";
import {
  ChatProject,
  DEFAULT_OPTIONS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  VoicedMessage,
} from "../lib/types";
import { ChatVideo } from "./ChatVideo";
import { buildChatVideoProps } from "../lib/timeline";
import { estimateSpeechSeconds } from "../lib/estimate";
import { MOCK_VOICES } from "../lib/tts/voices";

const demoProject: ChatProject = {
  left: { name: "Любимая 🤍", voice: MOCK_VOICES[1], avatarColor: "#b06ab3" },
  right: { name: "Я", voice: MOCK_VOICES[0], avatarColor: "#7a6be8" },
  theme: "dark",
  options: DEFAULT_OPTIONS,
  statusTime: "18:37",
  unreadCount: 1797,
  messages: [
    { id: "1", side: "left", text: "Привет! Ты где?" },
    { id: "2", side: "right", text: "Иду домой 🏃" },
    { id: "3", side: "left", text: "Опять опаздываешь 😤" },
    { id: "4", side: "left", text: "Мы не успеем в кино" },
    { id: "5", side: "right", text: "Успеем, обещаю!" },
  ],
};

const demoVoiced: VoicedMessage[] = demoProject.messages.map((m) => ({
  ...m,
  audioUrl: null,
  durationSeconds: estimateSpeechSeconds(m.text),
}));

const demoProps = buildChatVideoProps(demoProject, demoVoiced);

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChatVideo"
      component={ChatVideo}
      durationInFrames={demoProps.durationInFrames}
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
