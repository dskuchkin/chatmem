import { ChatProject, VoicedMessage } from "./types";
import { getTtsProvider } from "./tts";

/**
 * Synthesize every message in a project. Runs sequentially on purpose — the
 * FakeYou free queue does not love bursts of parallel jobs.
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
