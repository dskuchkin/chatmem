import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Side } from "../../lib/types";
import { ThemeTokens, FONT_STACK } from "../theme";

interface Props {
  side: Side;
  text: string;
  time: string;
  theme: ThemeTokens;
  appearMs: number;
}

export const MessageBubble: React.FC<Props> = ({ side, text, time, theme, appearMs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appearFrames = Math.max(1, Math.round((appearMs / 1000) * fps));
  const progress = spring({
    frame,
    fps,
    durationInFrames: appearFrames,
    config: { damping: 16, mass: 0.7, stiffness: 130 },
  });
  const scale = 0.82 + 0.18 * progress;
  const opacity = interpolate(progress, [0, 0.6], [0, 1], { extrapolateRight: "clamp" });
  const translateY = (1 - progress) * 26;

  const isLeft = side === "left";
  const bubbleBg = isLeft ? theme.incomingBubble : theme.outgoingBubble;
  const textColor = isLeft ? theme.incomingText : theme.outgoingText;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isLeft ? "flex-start" : "flex-end",
        marginTop: 16,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: isLeft ? "left bottom" : "right bottom",
      }}
    >
      <div
        style={{
          maxWidth: "76%",
          background: bubbleBg,
          color: textColor,
          fontFamily: FONT_STACK,
          fontSize: 40,
          lineHeight: 1.32,
          padding: "20px 26px 14px 26px",
          borderRadius: 26,
          borderBottomLeftRadius: isLeft ? 8 : 26,
          borderBottomRightRadius: isLeft ? 26 : 8,
          boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
          position: "relative",
          wordBreak: "break-word",
        }}
      >
        <span>{text}</span>
        <span
          style={{
            float: "right",
            marginLeft: 18,
            marginTop: 12,
            fontSize: 26,
            color: theme.timeText,
            whiteSpace: "nowrap",
            position: "relative",
            top: 8,
          }}
        >
          {time}
          {!isLeft && <span style={{ color: theme.tick, marginLeft: 8 }}>✓✓</span>}
        </span>
      </div>
    </div>
  );
};
