import { bufferToDataUri, estimateSpeechSeconds, makeSilenceWav } from "../wav";
import { MOCK_VOICES } from "./voices";
import { TtsProvider, TtsResult, Voice } from "./types";

/**
 * Offline provider: returns silence sized to an estimate of the phrase length.
 * Lets the whole pipeline (timeline + render + download) be exercised with no
 * network, so layout and timing can be verified before wiring real voices.
 */
export class MockTtsProvider implements TtsProvider {
  name = "mock" as const;

  async synthesize(text: string, _voice: Voice): Promise<TtsResult> {
    const durationSeconds = estimateSpeechSeconds(text);
    const wav = makeSilenceWav(durationSeconds);
    return {
      audioDataUri: bufferToDataUri(wav, "audio/wav"),
      durationSeconds,
    };
  }

  async listVoices(query?: string): Promise<Voice[]> {
    if (!query) return MOCK_VOICES;
    const q = query.toLowerCase();
    return MOCK_VOICES.filter((v) => v.label.toLowerCase().includes(q));
  }
}
