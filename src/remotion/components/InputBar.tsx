import React from "react";
import { ThemeTokens, FONT_STACK } from "../theme";

export const InputBar: React.FC<{ theme: ThemeTokens }> = ({ theme: t }) => {
  const circle: React.CSSProperties = {
    width: 84,
    height: 84,
    borderRadius: "50%",
    background: t.inputBg,
    border: `1px solid ${t.glassBorder}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: t.inputIcon,
    flexShrink: 0,
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
  };

  return (
    <div
      style={{
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "12px 22px 30px 22px",
        zIndex: 3,
      }}
    >
      <div style={circle}>
        {/* paperclip */}
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 11.5l-8.8 8.8a5 5 0 01-7-7l9-9a3.3 3.3 0 014.7 4.7l-9 9a1.6 1.6 0 01-2.3-2.3l8.3-8.3"
            stroke={t.inputIcon}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div
        style={{
          flex: 1,
          height: 84,
          borderRadius: 999,
          background: t.inputBg,
          border: `1px solid ${t.glassBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
          color: t.inputText,
          fontFamily: FONT_STACK,
          fontSize: 34,
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        <span>Сообщение</span>
        {/* sticker glyph */}
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3a9 9 0 109 9c0-.3 0-.6-.05-.9C18 12 12 12 12 18c0 .03-3-2-3-6"
            stroke={t.inputIcon}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* camera / instagram-like */}
      <div style={circle}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke={t.inputIcon} strokeWidth="2" />
          <circle cx="12" cy="12" r="4" stroke={t.inputIcon} strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.4" fill={t.inputIcon} />
        </svg>
      </div>
    </div>
  );
};
