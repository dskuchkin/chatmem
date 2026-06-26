import { ChatTheme } from "../lib/types";

export interface ThemeTokens {
  appBg: string;
  bgGradientFrom: string;
  bgGradientTo: string;
  /** Doodle wallpaper color + opacity (Telegram-style pattern overlay). */
  doodleColor: string;
  doodleOpacity: number;
  headerBg: string;
  headerText: string;
  headerSubtle: string;
  incomingBubble: string;
  incomingText: string;
  outgoingBubble: string;
  outgoingText: string;
  timeText: string;
  tick: string;
  bubbleShadow: string;
}

// Colors follow Telegram Web A (Ajaxy/telegram-tt): outgoing light #EEFFDE,
// incoming light #FFFFFF; default dark "cloud" theme blues.
export const THEMES: Record<ChatTheme, ThemeTokens> = {
  dark: {
    appBg: "#0e1621",
    bgGradientFrom: "#0d1620",
    bgGradientTo: "#1c2733",
    doodleColor: "#ffffff",
    doodleOpacity: 0.055,
    headerBg: "#17212b",
    headerText: "#ffffff",
    headerSubtle: "#6ab3f3",
    incomingBubble: "#182533",
    incomingText: "#ffffff",
    outgoingBubble: "#2b5278",
    outgoingText: "#ffffff",
    timeText: "rgba(255,255,255,0.5)",
    tick: "#6cc3ff",
    bubbleShadow: "0 1px 1.5px rgba(0,0,0,0.18)",
  },
  light: {
    appBg: "#d5dbdf",
    bgGradientFrom: "#d6dee2",
    bgGradientTo: "#c3d0c8",
    doodleColor: "#5a6b6f",
    doodleOpacity: 0.07,
    headerBg: "#ffffff",
    headerText: "#000000",
    headerSubtle: "#3a8fd6",
    incomingBubble: "#ffffff",
    incomingText: "#000000",
    outgoingBubble: "#eeffde",
    outgoingText: "#000000",
    timeText: "rgba(0,0,0,0.4)",
    tick: "#4fae4e",
    bubbleShadow: "0 1px 1.5px rgba(0,0,0,0.12)",
  },
};

// Telegram bubble radii: 0.9375rem (15px) / 0.375rem (6px).
export const BUBBLE_RADIUS = 18;
export const BUBBLE_RADIUS_SMALL = 7;

export const FONT_STACK =
  "'Helvetica Neue', Helvetica, Arial, 'Noto Sans', 'DejaVu Sans', 'Segoe UI', system-ui, sans-serif";
