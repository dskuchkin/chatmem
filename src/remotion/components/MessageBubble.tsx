import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Side } from "../../lib/types";
import {
  ThemeTokens,
  FONT_STACK,
  BUBBLE_RADIUS,
  BUBBLE_RADIUS_SMALL,
} from "../theme";
import { MessageAppendix } from "./MessageAppendix";

interface Props {
  side: Side;
  text: string;
  time: string;
  theme: ThemeTokens;
  appearMs: number;
  isFirstInGroup: boolean;
  isLastInGroup: boolean;
}

export const MessageBubble: React.FC<Props> = ({
  side,
  text,
  time,
  theme,
  appearMs,
  isFirstInGroup,
  isLastInGroup,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appearFrames = Math.max(1, Math.round((appearMs / 1000) * fps));
  const progress = spring({
    frame,
    fps,
    durationInFrames: appearFrames,
    config: { damping: 16, mass: 0.7, stiffness: 130 },
  });
  const scale = 0.84 + 0.16 * progress;
  const opacity = interpolate(progress, [0, 0.6], [0, 1], { extrapolateRight: "clamp" });
  const translateY = (1 - progress) * 22;

  const isLeft = side === "left";
  const bubbleBg = isLeft ? theme.incomingBubble : theme.outgoingBubble;
  const textColor = isLeft ? theme.incomingText : theme.outgoingText;

  // Telegram-style grouping: the tail side keeps a tight corner except at the
  // group's outer top/bottom; the far side is always fully rounded.
  const R = BUBBLE_RADIUS;
  const r = BUBBLE_RADIUS_SMALL;
  const tailTop = isFirstInGroup ? R : r;
  const tailBottom = isLastInGroup ? 0 : r;

  const radius = isLeft
    ? { borderTopLeftRadius: tailTop, borderBottomLeftRadius: tailBottom, borderTopRightRadius: R, borderBottomRightRadius: R }
    : { borderTopRightRadius: tailTop, borderBottomRightRadius: tailBottom, borderTopLeftRadius: R, borderBottomLeftRadius: R };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isLeft ? "flex-start" : "flex-end",
        marginTop: isFirstInGroup ? 16 : 5,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: isLeft ? "left bottom" : "right bottom",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: "78%",
          background: bubbleBg,
          color: textColor,
          fontFamily: FONT_STACK,
          fontSize: 40,
          lineHeight: 1.32,
          padding: "18px 24px 14px 24px",
          ...radius,
          boxShadow: theme.bubbleShadow,
          wordBreak: "break-word",
        }}
      >
        {isLastInGroup && <MessageAppendix side={side} color={bubbleBg} />}
        <span>{text}</span>
        <span
          style={{
            float: "right",
            marginLeft: 18,
            fontSize: 25,
            color: theme.timeText,
            whiteSpace: "nowrap",
            position: "relative",
            top: 14,
          }}
        >
          {time}
          {!isLeft && <span style={{ color: theme.tick, marginLeft: 7 }}>✓✓</span>}
        </span>
      </div>
    </div>
  );
};
