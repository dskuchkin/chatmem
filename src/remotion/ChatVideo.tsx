import React from "react";
import { AbsoluteFill, Audio, Sequence } from "remotion";
import { ChatVideoProps } from "../lib/types";
import { THEMES } from "./theme";
import { doodleBackground } from "./wallpaper";
import { ChatHeader } from "./components/ChatHeader";
import { MessageBubble } from "./components/MessageBubble";
import { TypingIndicator } from "./components/TypingIndicator";

function formatTime(index: number): string {
  const base = 21 * 60 + 34 + index; // start 21:34, +1 min per message
  const h = Math.floor(base / 60) % 24;
  const m = base % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

export const ChatVideo: React.FC<ChatVideoProps> = ({
  theme,
  header,
  appearMs,
  items,
}) => {
  const t = THEMES[theme];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${t.bgGradientFrom} 0%, ${t.bgGradientTo} 100%)`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Telegram-style doodle wallpaper */}
      <AbsoluteFill
        style={{
          backgroundImage: doodleBackground(t.doodleColor, t.doodleOpacity),
          backgroundRepeat: "repeat",
        }}
      />

      <ChatHeader
        name={header.name}
        subtitle={header.subtitle}
        avatarUrl={header.avatarUrl}
        avatarColor={header.avatarColor}
        theme={t}
      />

      {/* message viewport — bottom-anchored so new messages push older ones up */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 26px 36px 26px",
          overflow: "hidden",
        }}
      >
        {items.map((item, i) => {
          const isFirstInGroup = i === 0 || items[i - 1].side !== item.side;
          const isLastInGroup =
            i === items.length - 1 || items[i + 1].side !== item.side;
          return (
            <Sequence key={`msg-${item.id}`} from={item.fromFrame} layout="none">
              <MessageBubble
                side={item.side}
                text={item.text}
                time={formatTime(i)}
                theme={t}
                appearMs={appearMs}
                isFirstInGroup={isFirstInGroup}
                isLastInGroup={isLastInGroup}
              />
            </Sequence>
          );
        })}

        {items.map((item) =>
          item.typingFromFrame !== null ? (
            <Sequence
              key={`typing-${item.id}`}
              from={item.typingFromFrame}
              durationInFrames={item.typingDurationFrames}
              layout="none"
            >
              <TypingIndicator theme={t} />
            </Sequence>
          ) : null,
        )}
      </div>

      {/* audio tracks (no visual output) */}
      {items.map((item) =>
        item.audioUrl ? (
          <Sequence
            key={`audio-${item.id}`}
            from={item.fromFrame}
            durationInFrames={item.audioDurationFrames}
            layout="none"
          >
            <Audio src={item.audioUrl} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
