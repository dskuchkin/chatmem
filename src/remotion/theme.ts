import { ChatTheme } from "../lib/types";

export interface ThemeTokens {
  appBg: string;
  bgGradientFrom: string;
  bgGradientTo: string;
  headerBg: string;
  headerText: string;
  headerSubtle: string;
  incomingBubble: string;
  incomingText: string;
  outgoingBubble: string;
  outgoingText: string;
  timeText: string;
  tick: string;
}

export const THEMES: Record<ChatTheme, ThemeTokens> = {
  dark: {
    appBg: "#0e1621",
    bgGradientFrom: "#0e1621",
    bgGradientTo: "#11212f",
    headerBg: "#17212b",
    headerText: "#ffffff",
    headerSubtle: "#6ab7ff",
    incomingBubble: "#182533",
    incomingText: "#ffffff",
    outgoingBubble: "#2b5278",
    outgoingText: "#ffffff",
    timeText: "rgba(255,255,255,0.45)",
    tick: "#5ec1ff",
  },
  light: {
    appBg: "#e6ebee",
    bgGradientFrom: "#e3e6e3",
    bgGradientTo: "#d6e3d0",
    headerBg: "#ffffff",
    headerText: "#000000",
    headerSubtle: "#3a8fd6",
    incomingBubble: "#ffffff",
    incomingText: "#000000",
    outgoingBubble: "#effdde",
    outgoingText: "#000000",
    timeText: "rgba(0,0,0,0.35)",
    tick: "#4fae4e",
  },
};

export const FONT_STACK =
  "'Helvetica Neue', Helvetica, Arial, 'Noto Sans', 'DejaVu Sans', 'Segoe UI', system-ui, sans-serif";
