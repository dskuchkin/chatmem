import React from "react";
import { ThemeTokens, FONT_STACK } from "../theme";

interface Props {
  name: string;
  subtitle: string;
  avatarUrl: string | null;
  avatarColor: string;
  theme: ThemeTokens;
}

export const ChatHeader: React.FC<Props> = ({
  name,
  subtitle,
  avatarUrl,
  avatarColor,
  theme,
}) => {
  const monogram = (name.trim()[0] || "?").toUpperCase();
  return (
    <div
      style={{
        height: 150,
        flexShrink: 0,
        background: theme.headerBg,
        display: "flex",
        alignItems: "center",
        padding: "0 36px",
        gap: 28,
        boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
        zIndex: 2,
      }}
    >
      {/* back chevron */}
      <div style={{ color: theme.headerSubtle, fontSize: 56, fontWeight: 300, lineHeight: 1 }}>
        ‹
      </div>

      {/* avatar */}
      <div
        style={{
          width: 96,
          height: 96,
          borderRadius: "50%",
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
          flexShrink: 0,
        }}
      >
        {!avatarUrl && monogram}
      </div>

      {/* name + status */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
        <div
          style={{
            color: theme.headerText,
            fontSize: 44,
            fontWeight: 600,
            fontFamily: FONT_STACK,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {name}
        </div>
        <div style={{ color: theme.headerSubtle, fontSize: 30, fontFamily: FONT_STACK, marginTop: 4 }}>
          {subtitle}
        </div>
      </div>

      {/* call + menu glyphs */}
      <div style={{ color: theme.headerSubtle, fontSize: 46, display: "flex", gap: 30 }}>
        <span>📞</span>
        <span style={{ letterSpacing: 3 }}>⋮</span>
      </div>
    </div>
  );
};
