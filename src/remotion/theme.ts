import { ChatTheme } from "../lib/types";

export interface ThemeTokens {
  /** staticFile path to the baked doodle wallpaper. */
  wallpaper: string;
  baseBg: string;
  // bubbles
  outgoingBg: string; // gradient or solid color
  outgoingTail: string;
  outgoingText: string;
  incomingBg: string;
  incomingText: string;
  timeOut: string;
  timeIn: string;
  tick: string;
  bubbleShadow: string;
  // header / glass chrome
  glassBg: string;
  glassBorder: string;
  headerText: string;
  accent: string; // "печатает", back chevron, subtitle
  statusText: string;
  // input bar
  inputBg: string;
  inputText: string;
  inputIcon: string;
}

// Dark theme matches the modern Telegram iOS look with a purple bubble theme;
// light theme is the classic Telegram cloud look.
export const THEMES: Record<ChatTheme, ThemeTokens> = {
  dark: {
    wallpaper: "patterns/doodle-dark.png",
    baseBg: "#0a0a0d",
    outgoingBg: "linear-gradient(160deg, #9b7bf0 0%, #7a6be8 100%)",
    outgoingTail: "#8770ec",
    outgoingText: "#ffffff",
    incomingBg: "rgba(32,28,38,0.82)",
    incomingText: "#ffffff",
    timeOut: "rgba(255,255,255,0.7)",
    timeIn: "rgba(255,255,255,0.45)",
    tick: "#dcccff",
    bubbleShadow: "0 1px 2px rgba(0,0,0,0.28)",
    glassBg: "rgba(26,24,31,0.55)",
    glassBorder: "rgba(255,255,255,0.05)",
    headerText: "#ffffff",
    accent: "#8f9cf2",
    statusText: "#ffffff",
    inputBg: "rgba(26,24,31,0.6)",
    inputText: "rgba(255,255,255,0.45)",
    inputIcon: "rgba(255,255,255,0.55)",
  },
  light: {
    wallpaper: "patterns/doodle-light.png",
    baseBg: "#dde5e0",
    outgoingBg: "#effdde",
    outgoingTail: "#effdde",
    outgoingText: "#0a0a0a",
    incomingBg: "#ffffff",
    incomingText: "#0a0a0a",
    timeOut: "rgba(0,0,0,0.4)",
    timeIn: "rgba(0,0,0,0.35)",
    tick: "#4fae4e",
    bubbleShadow: "0 1px 2px rgba(0,0,0,0.12)",
    glassBg: "rgba(255,255,255,0.62)",
    glassBorder: "rgba(0,0,0,0.05)",
    headerText: "#0a0a0a",
    accent: "#3a8fd6",
    statusText: "#0a0a0a",
    inputBg: "rgba(255,255,255,0.7)",
    inputText: "rgba(0,0,0,0.4)",
    inputIcon: "rgba(0,0,0,0.5)",
  },
};

// Telegram bubble radii (scaled up for 1080-wide canvas).
export const BUBBLE_RADIUS = 22;
export const BUBBLE_RADIUS_SMALL = 8;

export const FONT_STACK =
  "'Helvetica Neue', Helvetica, Arial, 'Noto Sans', 'DejaVu Sans', 'Segoe UI', system-ui, sans-serif";
