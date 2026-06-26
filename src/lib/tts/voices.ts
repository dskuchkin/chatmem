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
 * speech, prefer the Russian-language entries below (`lang: "ru"`,
 * `requiresLatin: false`) — these are real Russian-speaking FakeYou models.
 *
 * The Russian models carry a fixed `token` (verified to resolve via /tts/list
 * and to produce audio) plus a `searchName` fallback. FakeYou tags them `en` in
 * its metadata, so they are NOT discoverable by the live RU filter — pinning the
 * token here is the only reliable way to surface them.
 */
export const MOCK_VOICES: Voice[] = [
  { id: "mock-spongebob", label: "Спанч Боб (демо)", emoji: "🧽", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
  { id: "mock-illidan", label: "Иллидан (демо)", emoji: "😈", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
  { id: "mock-narrator", label: "Рассказчик (демо)", emoji: "🎙️", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
];

export const FAKEYOU_VOICES: Voice[] = [
  // ===== Чистая русская речь (русскоязычные модели FakeYou) =====
  // Реальные русскоговорящие TTS-модели. Токены проверены: резолвятся через
  // /tts/list и отдают аудио на кириллическом тексте (requiresLatin: false).
  { id: "fy-ru-slivki", label: "Сливки Шоу", emoji: "🥛", provider: "fakeyou", token: "weight_myjeshk8mn4zraxbbab95xn2h", searchName: "(RUS) Slivki Show", lang: "ru", requiresLatin: false, category: "Русские голоса" },
  { id: "fy-ru-sofia", label: "София (робот)", emoji: "🤖", provider: "fakeyou", token: "weight_zbhvkhghgy6wpqcme4ras6ed6", searchName: "SOFIA-50 (Russian)", lang: "ru", requiresLatin: false, category: "Русские голоса" },
  { id: "fy-ru-valeria", label: "Валерия (робот)", emoji: "👩‍🚀", provider: "fakeyou", token: "weight_nbdmpfwfbhr4skyzdt817b52a", searchName: "VALERIA-82 (Russian)", lang: "ru", requiresLatin: false, category: "Русские голоса" },
  { id: "fy-ru-lm42", label: "ЛМ-42 (робот)", emoji: "🦾", provider: "fakeyou", token: "weight_2awgb1g9vg6bm5k5jq0kexawt", searchName: "LM-42 (Russian)", lang: "ru", requiresLatin: false, category: "Русские голоса" },

  // ===== English meme characters — Russian text gets transliterated for the accent. =====
  { id: "fy-spongebob", label: "SpongeBob", emoji: "🧽", provider: "fakeyou", token: null, searchName: "SpongeBob SquarePants", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-illidan", label: "Illidan Stormrage", emoji: "😈", provider: "fakeyou", token: null, searchName: "Illidan", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-patrick", label: "Patrick Star", emoji: "⭐", provider: "fakeyou", token: null, searchName: "Patrick Star", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-squidward", label: "Squidward", emoji: "🦑", provider: "fakeyou", token: null, searchName: "Squidward", lang: "en", requiresLatin: true, category: "Мемные персонажи" },
  { id: "fy-morgan-freeman", label: "Morgan Freeman", emoji: "🎬", provider: "fakeyou", token: null, searchName: "Morgan Freeman", lang: "en", requiresLatin: true, category: "Знаменитости" },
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
