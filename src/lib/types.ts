// Shared domain types. Must stay free of any Node-only imports so this module
// can be used in the browser (editor + Remotion <Player>) and on the server
// (API routes + Remotion renderer) alike.

import { Voice } from "./tts/types";

export type Side = "left" | "right";

export type ChatTheme = "dark" | "light";

/** A single chat message authored in the editor. */
export interface Message {
  id: string;
  side: Side; // left = собеседник (incoming), right = мы (outgoing)
  text: string;
}

/** One side of the conversation. */
export interface Participant {
  name: string;
  /** Full voice object chosen in the picker (provider-agnostic). */
  voice: Voice;
  /** Optional avatar image (data URI or URL). */
  avatarUrl?: string;
  /** Fallback monogram background color when no avatar image is set. */
  avatarColor: string;
}

/** Timing / behaviour knobs for the generated video. */
export interface ChatOptions {
  fps: number;
  /** How long the "typing…" indicator shows before each incoming message. */
  typingMs: number;
  /** Pause after a message finishes talking before the next one starts. */
  gapMs: number;
  /** Bubble pop-in animation length. */
  appearMs: number;
  /** Silent lead-in before the first message. */
  leadInMs: number;
  /** Silent tail after the last message. */
  tailMs: number;
  showTyping: boolean;
}

/** The full project the editor produces and the backend renders. */
export interface ChatProject {
  /** Header title — the name shown at the top (the собеседник). */
  left: Participant;
  /** Us — the outgoing side. */
  right: Participant;
  theme: ChatTheme;
  messages: Message[];
  options: ChatOptions;
  /** Clock shown in the iOS status bar. */
  statusTime?: string;
  /** Unread badge next to the back chevron. */
  unreadCount?: number;
}

/** A message after TTS has been generated for it. */
export interface VoicedMessage extends Message {
  /** Audio as a data URI (wav/mp3) or a URL the renderer can load. */
  audioUrl: string | null;
  durationSeconds: number;
}

// ---- Props consumed by the Remotion composition ----

export interface RenderItem {
  id: string;
  side: Side;
  text: string;
  audioUrl: string | null;
  /** Frame at which the bubble appears. */
  fromFrame: number;
  /** Frames the audio plays for. */
  audioDurationFrames: number;
  /** Frame the typing indicator starts (relative to timeline), or null. */
  typingFromFrame: number | null;
  typingDurationFrames: number;
}

export interface ChatVideoProps {
  theme: ChatTheme;
  header: {
    name: string;
    avatarUrl: string | null;
    avatarColor: string;
    statusTime: string;
    backCount: number;
  };
  fps: number;
  appearMs: number;
  items: RenderItem[];
  /** Frame ranges where the partner shows as "typing". */
  typingWindows: Array<[number, number]>;
  /** Total length of the video. */
  durationInFrames: number;
  // Remotion's Composition/Player generics require props to be index-signature
  // compatible with Record<string, unknown>.
  [key: string]: unknown;
}

export const DEFAULT_OPTIONS: ChatOptions = {
  fps: 30,
  typingMs: 900,
  gapMs: 450,
  appearMs: 280,
  leadInMs: 500,
  tailMs: 1200,
  showTyping: true,
};

/** Instagram Reels canvas. */
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
