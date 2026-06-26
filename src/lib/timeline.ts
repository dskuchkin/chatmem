import {
  ChatOptions,
  ChatProject,
  ChatVideoProps,
  RenderItem,
  VoicedMessage,
} from "./types";

const msToFrames = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

/**
 * Build the deterministic frame timeline for a conversation. Pure function —
 * used identically by the in-browser <Player> preview and the server renderer,
 * so the preview and the final mp4 are always in sync.
 *
 * Layout per message:
 *   [typing indicator?] -> bubble appears + audio plays -> gap -> next
 * Bubbles accumulate (each Sequence runs to the end of the video), so older
 * messages stay on screen and scroll up as new ones arrive.
 */
export function buildTimeline(
  messages: VoicedMessage[],
  options: ChatOptions,
): { items: RenderItem[]; durationInFrames: number } {
  const { fps } = options;
  const items: RenderItem[] = [];
  let cursor = msToFrames(options.leadInMs, fps);

  for (const msg of messages) {
    let typingFromFrame: number | null = null;
    let typingDurationFrames = 0;

    // Show a typing indicator before *incoming* (собеседник) messages only —
    // we don't show ourselves typing.
    if (options.showTyping && options.typingMs > 0 && msg.side === "left") {
      typingFromFrame = cursor;
      typingDurationFrames = msToFrames(options.typingMs, fps);
      cursor += typingDurationFrames;
    }

    const fromFrame = cursor;
    const audioDurationFrames = Math.max(
      1,
      Math.ceil(msg.durationSeconds * fps),
    );

    items.push({
      id: msg.id,
      side: msg.side,
      text: msg.text,
      audioUrl: msg.audioUrl,
      fromFrame,
      audioDurationFrames,
      typingFromFrame,
      typingDurationFrames,
    });

    cursor += audioDurationFrames + msToFrames(options.gapMs, fps);
  }

  const durationInFrames = Math.max(
    1,
    cursor + msToFrames(options.tailMs, fps),
  );

  return { items, durationInFrames };
}

/** Assemble the full props object for the Remotion composition. */
export function buildChatVideoProps(
  project: ChatProject,
  voiced: VoicedMessage[],
): ChatVideoProps {
  const { items, durationInFrames } = buildTimeline(voiced, project.options);

  const typingWindows = items
    .filter((it) => it.typingFromFrame !== null)
    .map(
      (it) =>
        [it.typingFromFrame as number, (it.typingFromFrame as number) + it.typingDurationFrames] as [
          number,
          number,
        ],
    );

  return {
    theme: project.theme,
    header: {
      name: project.left.name || "Собеседник",
      avatarUrl: project.left.avatarUrl ?? null,
      avatarColor: project.left.avatarColor,
      statusTime: project.statusTime || "18:37",
      backCount: project.unreadCount ?? 12,
    },
    fps: project.options.fps,
    appearMs: project.options.appearMs,
    items,
    typingWindows,
    durationInFrames,
  };
}
