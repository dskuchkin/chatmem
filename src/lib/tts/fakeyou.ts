import { bufferToDataUri, wavDurationSeconds } from "../wav";
import { transliterateRuToLatin } from "../transliterate";
import { FAKEYOU_VOICES } from "./voices";
import { TtsProvider, TtsResult, Voice } from "./types";

const API = "https://api.fakeyou.com";
// Where finished wav files live. Overridable in case FakeYou rotates CDNs.
const CDN_BASE =
  process.env.FAKEYOU_CDN_BASE || "https://storage.googleapis.com/vocodes-public";

const POLL_INTERVAL_MS = 2500;
const POLL_TIMEOUT_MS = 180_000;

interface FakeYouModel {
  model_token: string;
  title: string;
  ietf_language_tag?: string;
  category_tokens?: string[];
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class FakeYouTtsProvider implements TtsProvider {
  name = "fakeyou" as const;

  private cookie: string | null = process.env.FAKEYOU_SESSION_COOKIE || null;
  private loggedIn = false;
  private modelCache: FakeYouModel[] | null = null;
  private resolved = new Map<string, string>(); // voice.id -> model_token

  private headers(json = true): Record<string, string> {
    const h: Record<string, string> = { Accept: "application/json" };
    if (json) h["Content-Type"] = "application/json";
    if (this.cookie) h["Cookie"] = this.cookie;
    return h;
  }

  /** Optional login for priority queue / fewer limits. */
  private async ensureLogin(): Promise<void> {
    if (this.loggedIn || this.cookie) return;
    const username = process.env.FAKEYOU_USERNAME;
    const password = process.env.FAKEYOU_PASSWORD;
    if (!username || !password) return; // anonymous queue is fine

    const res = await fetch(`${API}/v1/login`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify({ username_or_email: username, password }),
    });
    const setCookies = res.headers.getSetCookie?.() ?? [];
    const session = setCookies.find((c) => c.startsWith("session="));
    if (session) this.cookie = session.split(";")[0];
    this.loggedIn = true;
  }

  private async fetchModels(): Promise<FakeYouModel[]> {
    if (this.modelCache) return this.modelCache;
    const res = await fetch(`${API}/tts/list`, { headers: this.headers(false) });
    if (!res.ok) throw new Error(`FakeYou /tts/list failed: HTTP ${res.status}`);
    const data = (await res.json()) as { success: boolean; models: FakeYouModel[] };
    if (!data.success) throw new Error("FakeYou /tts/list returned success=false");
    this.modelCache = data.models;
    return data.models;
  }

  private async resolveToken(voice: Voice): Promise<string> {
    if (voice.token) return voice.token;
    const cached = this.resolved.get(voice.id);
    if (cached) return cached;

    const name = (voice.searchName || voice.label).toLowerCase();
    const models = await this.fetchModels();
    // Prefer an exact title match, otherwise the first title that contains it.
    const exact = models.find((m) => m.title.toLowerCase() === name);
    const partial = models.find((m) => m.title.toLowerCase().includes(name));
    const picked = exact || partial;
    if (!picked) {
      throw new Error(
        `FakeYou: no voice model found for "${voice.searchName || voice.label}". ` +
          `Pick one on fakeyou.com and set its TM token in voices.ts.`,
      );
    }
    this.resolved.set(voice.id, picked.model_token);
    return picked.model_token;
  }

  async synthesize(text: string, voice: Voice): Promise<TtsResult> {
    await this.ensureLogin();
    const token = await this.resolveToken(voice);

    const inferenceText = voice.requiresLatin
      ? transliterateRuToLatin(text)
      : text;

    // 1) submit job
    const submit = await fetch(`${API}/tts/inference`, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify({
        tts_model_token: token,
        uuid_idempotency_token: crypto.randomUUID(),
        inference_text: inferenceText,
      }),
    });
    if (!submit.ok) {
      throw new Error(`FakeYou inference failed: HTTP ${submit.status}`);
    }
    const submitData = (await submit.json()) as {
      success: boolean;
      inference_job_token?: string;
    };
    if (!submitData.success || !submitData.inference_job_token) {
      throw new Error("FakeYou inference: no job token returned");
    }
    const jobToken = submitData.inference_job_token;

    // 2) poll the queue until the job finishes
    const wavPath = await this.pollJob(jobToken);

    // 3) download the wav and measure it
    const audioUrl = wavPath.startsWith("http") ? wavPath : `${CDN_BASE}${wavPath}`;
    const audioRes = await fetch(audioUrl);
    if (!audioRes.ok) {
      throw new Error(`FakeYou audio download failed: HTTP ${audioRes.status}`);
    }
    const buf = Buffer.from(await audioRes.arrayBuffer());
    const durationSeconds = wavDurationSeconds(buf) || text.length / 14;

    return {
      audioDataUri: bufferToDataUri(buf, "audio/wav"),
      durationSeconds,
    };
  }

  private async pollJob(jobToken: string): Promise<string> {
    const deadline = Date.now() + POLL_TIMEOUT_MS;
    while (Date.now() < deadline) {
      await sleep(POLL_INTERVAL_MS);
      const res = await fetch(`${API}/tts/job/${jobToken}`, {
        headers: this.headers(false),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        success: boolean;
        state?: {
          status: string;
          maybe_public_bucket_wav_audio_path?: string | null;
        };
      };
      const state = data.state;
      if (!state) continue;
      switch (state.status) {
        case "complete_success":
          if (state.maybe_public_bucket_wav_audio_path) {
            return state.maybe_public_bucket_wav_audio_path;
          }
          throw new Error("FakeYou job complete but no audio path");
        case "complete_failure":
        case "dead":
          throw new Error(`FakeYou job failed: ${state.status}`);
        default:
          // pending / started / attempt_failed -> keep polling
          break;
      }
    }
    throw new Error("FakeYou job timed out");
  }

  async listVoices(query?: string): Promise<Voice[]> {
    let models: FakeYouModel[];
    try {
      models = await this.fetchModels();
    } catch {
      return FAKEYOU_VOICES; // offline fallback to the curated list
    }
    const q = (query || "").toLowerCase().trim();
    const filtered = q
      ? models.filter((m) => m.title.toLowerCase().includes(q))
      : models.slice(0, 100);
    return filtered.slice(0, 100).map((m) => ({
      id: `fy:${m.model_token}`,
      label: m.title,
      emoji: "🎭",
      provider: "fakeyou" as const,
      token: m.model_token,
      lang: m.ietf_language_tag?.startsWith("ru") ? ("ru" as const) : ("en" as const),
      requiresLatin: !m.ietf_language_tag?.startsWith("ru"),
      category: "FakeYou",
    }));
  }
}
