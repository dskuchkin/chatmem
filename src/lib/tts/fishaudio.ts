import { bufferToDataUri, wavDurationSeconds, estimateSpeechSeconds } from "../wav";
import { FISHAUDIO_VOICES } from "./voices";
import { TtsProvider, TtsResult, Voice } from "./types";

const API = "https://api.fish.audio";

// Backend TTS model (sent as the `model` header). `s2.1-pro-free` is free under
// Fair Use until 2026-07-24; switch to `s2-pro` / `s1` afterwards. Overridable.
const MODEL = process.env.FISH_AUDIO_MODEL || "s2.1-pro-free";

interface FishModel {
  _id: string;
  title: string;
  languages?: string[];
}

/**
 * Fish Audio TTS (https://fish.audio). Unlike the old FakeYou queue, generation
 * is synchronous: POST /v1/tts streams the audio back directly, no job polling.
 *
 * A voice is selected by `reference_id` (voice.token) — either a community model
 * id (the hex in a `fish.audio/m/<id>` URL) or one of your own clones. The model
 * is multilingual, so any reference voice can speak Russian; the timbre comes
 * from the reference, the language from the input text.
 */
export class FishAudioTtsProvider implements TtsProvider {
  name = "fishaudio" as const;

  private apiKey: string = process.env.FISH_AUDIO_API_KEY || "";

  private headers(extra: Record<string, string> = {}): Record<string, string> {
    return { Authorization: `Bearer ${this.apiKey}`, ...extra };
  }

  async synthesize(text: string, voice: Voice): Promise<TtsResult> {
    if (!this.apiKey) {
      throw new Error(
        "FISH_AUDIO_API_KEY не задан. Получи ключ на https://fish.audio/app/api-keys/ " +
          "и добавь его в .env.",
      );
    }

    const res = await fetch(`${API}/v1/tts`, {
      method: "POST",
      headers: this.headers({ "Content-Type": "application/json", model: MODEL }),
      body: JSON.stringify({
        text,
        reference_id: voice.token || undefined, // null => Fish built-in default voice
        format: "wav",
        normalize: true,
        latency: "normal",
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(
        `Fish Audio TTS failed: HTTP ${res.status}` +
          (detail ? ` — ${detail.slice(0, 200)}` : ""),
      );
    }

    const buf = Buffer.from(await res.arrayBuffer());
    const durationSeconds = wavDurationSeconds(buf) || estimateSpeechSeconds(text);

    return {
      audioDataUri: bufferToDataUri(buf, "audio/wav"),
      durationSeconds,
    };
  }

  async listVoices(query?: string): Promise<Voice[]> {
    if (!this.apiKey) return FISHAUDIO_VOICES; // no key -> curated list only
    try {
      const params = new URLSearchParams({
        page_size: "30",
        page_number: "1",
        sort_by: "task_count",
      });
      if (query) params.set("title", query);

      const res = await fetch(`${API}/model?${params.toString()}`, {
        headers: this.headers({ Accept: "application/json" }),
      });
      if (!res.ok) return FISHAUDIO_VOICES;

      const data = (await res.json()) as { items?: FishModel[] };
      const items = data.items || [];
      if (!items.length) return FISHAUDIO_VOICES;

      return items.map((m) => ({
        id: `fish:${m._id}`,
        label: m.title,
        emoji: "🐟",
        provider: "fishaudio" as const,
        token: m._id,
        lang: m.languages?.includes("ru") ? ("ru" as const) : ("en" as const),
        requiresLatin: false,
        category: "Fish Audio",
      }));
    } catch {
      return FISHAUDIO_VOICES; // network/offline fallback
    }
  }
}
