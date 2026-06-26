import { ChatProject, VoicedMessage } from "./types";
import { getTtsProvider } from "./tts";

/**
 * Synthesize every message in a project. Runs sequentially on purpose — keeps
 * us well within the TTS provider's rate limits and preserves message order.
 */
export async function synthesizeProject(
  project: ChatProject,
): Promise<VoicedMessage[]> {
  const provider = getTtsProvider();
  const out: VoicedMessage[] = [];

  for (const m of project.messages) {
    const voice = m.side === "left" ? project.left.voice : project.right.voice;
    const { audioDataUri, durationSeconds } = await provider.synthesize(
      m.text,
      voice,
    );
    out.push({ ...m, audioUrl: audioDataUri, durationSeconds });
  }

  return out;
}
