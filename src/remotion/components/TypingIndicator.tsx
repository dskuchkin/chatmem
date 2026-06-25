import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ThemeTokens } from "../theme";

interface Props {
  theme: ThemeTokens;
}

/** Three bouncing dots in an incoming-style bubble ("печатает…"). */
export const TypingIndicator: React.FC<Props> = ({ theme }) => {
  const frame = useCurrentFrame();
  const dot = (phase: number) => {
    const t = (frame + phase * 6) % 30;
    const y = interpolate(t, [0, 8, 16, 30], [0, -12, 0, 0], {
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: theme.timeText,
          transform: `translateY(${y}px)`,
        }}
      />
    );
  };

  return (
    <div style={{ display: "flex", justifyContent: "flex-start", marginTop: 16 }}>
      <div
        style={{
          background: theme.incomingBubble,
          padding: "26px 30px",
          borderRadius: 26,
          borderBottomLeftRadius: 8,
          display: "flex",
          gap: 14,
          alignItems: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
        }}
      >
        {dot(0)}
        {dot(1)}
        {dot(2)}
      </div>
    </div>
  );
};
