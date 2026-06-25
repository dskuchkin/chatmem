import { Voice } from "./types";

/**
 * Built-in voice catalog.
 *
 * - `mock` voices always work offline (silence sized to the text) and are used
 *   to test layout, timing and rendering without any network.
 * - `fakeyou` voices carry either a fixed model `token` or a `searchName` that
 *   the FakeYou provider resolves against the live catalog the first time it is
 *   used. Tokens for community models change/disappear, so resolving by name is
 *   the more durable default; paste a fixed `TM:...` token here once you've
 *   picked a model you like on https://fakeyou.com.
 *
 * NOTE on language: the famous meme characters (SpongeBob, Illidan, ...) are
 * English-trained. With `requiresLatin: true` we transliterate Russian text to
 * Latin so they pronounce it with the signature funny accent. For clean Russian
 * speech, prefer the Russian-language entries (community RU models / RU dubs).
 */
export const MOCK_VOICES: Voice[] = [
  { id: "mock-spongebob", label: "Спанч Боб (демо)", emoji: "🧽", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
  { id: "mock-illidan", label: "Иллидан (демо)", emoji: "😈", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
  { id: "mock-narrator", label: "Рассказчик (демо)", emoji: "🎙️", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
];

export const FAKEYOU_VOICES: Voice[] = [
  // English meme characters — Russian text gets transliterated for the accent.
  { id: "fy-spongebob", label: "SpongeBob", emoji: "🧽", provider: "fakeyou", token: null, searchName: "SpongeBob SquarePants", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-illidan", label: "Illidan Stormrage", emoji: "😈", provider: "fakeyou", token: null, searchName: "Illidan", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-patrick", label: "Patrick Star", emoji: "⭐", provider: "fakeyou", token: null, searchName: "Patrick Star", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-squidward", label: "Squidward", emoji: "🦑", provider: "fakeyou", token: null, searchName: "Squidward", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-morgan-freeman", label: "Morgan Freeman", emoji: "🎬", provider: "fakeyou", token: null, searchName: "Morgan Freeman", lang: "en", requiresLatin: true, category: "Знаменитости" },
  // Russian-language slots — fill `searchName` with a RU model you like, or set
  // a fixed `TM:` token. Left here as a starting point for clean Russian speech.
  { id: "fy-ru-1", label: "Русский голос #1", emoji: "🇷🇺", provider: "fakeyou", token: null, searchName: "Russian", lang: "ru", requiresLatin: false, category: "Русские" },
];

export const ALL_VOICES: Voice[] = [...MOCK_VOICES, ...FAKEYOU_VOICES];

export function findVoice(id: string): Voice | undefined {
  return ALL_VOICES.find((v) => v.id === id);
}

/** Voices to surface in the UI for the active provider (+ mock always shown). */
export function catalogForProvider(provider: string): Voice[] {
  if (provider === "fakeyou") return [...FAKEYOU_VOICES, ...MOCK_VOICES];
  return MOCK_VOICES;
}
