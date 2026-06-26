export type TtsProviderName = "mock" | "fishaudio";

export interface Voice {
  /** Stable id used in the project / UI. */
  id: string;
  label: string;
  emoji: string;
  provider: TtsProviderName;
  /**
   * Provider voice/model id. For Fish Audio this is the `reference_id`
   * (the hex id from a `fish.audio/m/<id>` URL). If null, the provider uses its
   * built-in default voice.
   */
  token: string | null;
  /** Human-readable model name (documentation / live-search fallback). */
  searchName?: string;
  lang: "ru" | "en";
  /**
   * Legacy flag: when true, Cyrillic input is transliterated to Latin before
   * synthesis. Not needed for Fish Audio (its model speaks Russian natively).
   */
  requiresLatin: boolean;
  category?: string;
}

export interface TtsResult {
  /** Audio as a base64 data URI the browser <Player> and renderer can play. */
  audioDataUri: string;
  durationSeconds: number;
}

export interface TtsProvider {
  name: TtsProviderName;
  /** Synthesize a single phrase with the given voice. */
  synthesize(text: string, voice: Voice): Promise<TtsResult>;
  /** Search the provider's voice catalog (best-effort; may be empty offline). */
  listVoices(query?: string): Promise<Voice[]>;
}
