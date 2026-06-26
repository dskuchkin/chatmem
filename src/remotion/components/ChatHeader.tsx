import React from "react";
import { useCurrentFrame } from "remotion";
import { ThemeTokens, FONT_STACK } from "../theme";

interface Props {
  name: string;
  avatarUrl: string | null;
  avatarColor: string;
  theme: ThemeTokens;
  /** Frame ranges during which the partner is "typing". */
  typingWindows: Array<[number, number]>;
  backCount: number;
  statusTime: string;
}

const StatusBar: React.FC<{ t: ThemeTokens; time: string }> = ({ t, time }) => {
  const bar = (h: number) => (
    <div style={{ width: 7, height: h, borderRadius: 2, background: t.statusText }} />
  );
  return (
    <div
      style={{
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px",
        color: t.statusText,
        fontFamily: FONT_STACK,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 34, fontWeight: 600 }}>{time}</span>
        <span style={{ fontSize: 26, opacity: 0.85 }}>🔕</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
          {bar(10)}
          {bar(15)}
          {bar(20)}
          {bar(25)}
        </div>
        {/* wifi */}
        <svg width="34" height="26" viewBox="0 0 24 18" style={{ marginLeft: 2 }}>
          <path
            d="M12 3C7.5 3 3.7 4.7 1 7.4l2 2C5.3 7.2 8.5 6 12 6s6.7 1.2 9 3.4l2-2C20.3 4.7 16.5 3 12 3zm0 5c-2.6 0-5 1-6.8 2.6l2 2C8.5 11.6 10.1 11 12 11s3.5.6 4.8 1.6l2-2C17 9 14.6 8 12 8zm0 5c-1 0-2 .4-2.7 1.1L12 17l2.7-2.9C14 13.4 13 13 12 13z"
            fill={t.statusText}
          />
        </svg>
        {/* battery */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 28, fontWeight: 600 }}>22</span>
          <div
            style={{
              width: 46,
              height: 24,
              borderRadius: 7,
              border: `2px solid ${t.statusText}`,
              opacity: 0.9,
              padding: 3,
              position: "relative",
            }}
          >
            <div style={{ width: "40%", height: "100%", borderRadius: 3, background: t.statusText }} />
            <div
              style={{
                position: "absolute",
                right: -5,
                top: 7,
                width: 4,
                height: 10,
                borderRadius: 2,
                background: t.statusText,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ChatHeader: React.FC<Props> = ({
  name,
  avatarUrl,
  avatarColor,
  theme: t,
  typingWindows,
  backCount,
  statusTime,
}) => {
  const frame = useCurrentFrame();
  const isTyping = typingWindows.some(([a, b]) => frame >= a && frame < b);
  const monogram = (name.trim()[0] || "?").toUpperCase();

  const glass: React.CSSProperties = {
    background: t.glassBg,
    border: `1px solid ${t.glassBorder}`,
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    borderRadius: 999,
  };

  const dotOpacity = (i: number) => {
    const phase = ((frame + i * 6) % 30) / 30;
    return 0.35 + 0.65 * (Math.sin(phase * Math.PI * 2) * 0.5 + 0.5);
  };

  return (
    <div style={{ flexShrink: 0, zIndex: 3 }}>
      <StatusBar t={t} time={statusTime} />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "4px 22px 12px 22px",
        }}
      >
        {/* back + unread pill */}
        <div
          style={{
            ...glass,
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "10px 22px 10px 14px",
            color: t.accent,
          }}
        >
          <span style={{ fontSize: 46, fontWeight: 300, lineHeight: 0.8, marginTop: -4 }}>‹</span>
          <span style={{ fontSize: 30, fontWeight: 600, color: t.headerText }}>{backCount}</span>
        </div>

        {/* name + status pill */}
        <div
          style={{
            ...glass,
            flex: 1,
            minWidth: 0,
            padding: "12px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              color: t.headerText,
              fontSize: 40,
              fontWeight: 700,
              fontFamily: FONT_STACK,
              maxWidth: "100%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {name}
          </div>
          <div
            style={{
              marginTop: 4,
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: t.accent,
              fontSize: 28,
              fontFamily: FONT_STACK,
            }}
          >
            {isTyping ? (
              <>
                <span style={{ display: "flex", gap: 6, marginRight: 2 }}>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: "50%",
                        background: t.accent,
                        opacity: dotOpacity(i),
                      }}
                    />
                  ))}
                </span>
                печатает
              </>
            ) : (
              "в сети"
            )}
          </div>
        </div>

        {/* avatar (right) */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            flexShrink: 0,
            background: avatarUrl ? undefined : avatarColor,
            backgroundImage: avatarUrl ? `url(${avatarUrl})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 44,
            fontWeight: 600,
            fontFamily: FONT_STACK,
            border: `1px solid ${t.glassBorder}`,
          }}
        >
          {!avatarUrl && monogram}
        </div>
      </div>
    </div>
  );
};
