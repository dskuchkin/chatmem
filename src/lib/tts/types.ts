export type TtsProviderName = "mock" | "fakeyou";

export interface Voice {
  /** Stable id used in the project / UI. */
  id: string;
  label: string;
  emoji: string;
  provider: TtsProviderName;
  /**
   * Provider model token (FakeYou `TM:...`). If null, the provider resolves the
   * model at runtime by searching the live catalog for `searchName` — handy so
   * we never hardcode a token that might go stale.
   */
  token: string | null;
  /** Used to resolve a model by name when `token` is null. */
  searchName?: string;
  lang: "ru" | "en";
  /** When true, Cyrillic input is transliterated to Latin before synthesis. */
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
