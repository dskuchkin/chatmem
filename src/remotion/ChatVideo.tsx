import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ChatVideoProps } from "../lib/types";
import { THEMES } from "./theme";
import { ChatHeader } from "./components/ChatHeader";
import { MessageBubble } from "./components/MessageBubble";
import { InputBar } from "./components/InputBar";

function formatTime(index: number): string {
  const base = 18 * 60 + 34 + index; // start 18:34, +1 min per message
  const h = Math.floor(base / 60) % 24;
  const m = base % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

export const ChatVideo: React.FC<ChatVideoProps> = ({
  theme,
  header,
  appearMs,
  items,
  typingWindows,
}) => {
  const t = THEMES[theme];

  return (
    <AbsoluteFill style={{ background: t.baseBg }}>
      {/* doodle wallpaper (baked from the real Telegram pattern) */}
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile(t.wallpaper)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column" }}>
        <ChatHeader
          name={header.name}
          avatarUrl={header.avatarUrl}
          avatarColor={header.avatarColor}
          theme={t}
          typingWindows={typingWindows}
          backCount={header.backCount}
          statusTime={header.statusTime}
        />

        {/* message viewport — bottom-anchored so new messages push older up */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "0 26px 14px 26px",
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
        </div>

        <InputBar theme={t} />
      </AbsoluteFill>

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
