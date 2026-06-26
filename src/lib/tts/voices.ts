import { Voice } from "./types";

/**
 * Built-in voice catalog.
 *
 * - `mock` voices always work offline (silence sized to the text) and are used
 *   to test layout, timing and rendering without any network.
 * - `fishaudio` voices carry a `reference_id` in the `token` field (the hex id
 *   from a `fish.audio/m/<id>` URL). Generation uses Fish Audio's multilingual
 *   model, so every voice below speaks clean Russian directly — no
 *   transliteration. To use other voices, search any of Fish Audio's 2M+
 *   community models right in the UI, or paste a model's id here.
 */
export const MOCK_VOICES: Voice[] = [
  { id: "mock-spongebob", label: "Спанч Боб (демо)", emoji: "🧽", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
  { id: "mock-illidan", label: "Иллидан (демо)", emoji: "😈", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
  { id: "mock-narrator", label: "Рассказчик (демо)", emoji: "🎙️", provider: "mock", token: null, lang: "ru", requiresLatin: false, category: "Демо" },
];

export const FISHAUDIO_VOICES: Voice[] = [
  // ===== Грубые / брутальные голоса (типа Иллидана) =====
  { id: "fish-demon-king", label: "Демон-Король", emoji: "😈", provider: "fishaudio", token: "7faf1718caf0448a939a054cd722c68c", searchName: "Demon King", lang: "ru", requiresLatin: false, category: "Грубые голоса" },
  { id: "fish-demon", label: "Демон", emoji: "👹", provider: "fishaudio", token: "32f26762b7df4151bdd04ac820eb43b4", searchName: "Demon", lang: "ru", requiresLatin: false, category: "Грубые голоса" },
  { id: "fish-evil-deep", label: "Злодей (низкий)", emoji: "🦹", provider: "fishaudio", token: "afd997bbf2764e798c4e106ba8063a11", searchName: "DEEP VOICE / EVIL CHARACTER", lang: "ru", requiresLatin: false, category: "Грубые голоса" },

  // ===== Мемные персонажи =====
  { id: "fish-spongebob", label: "Спанч Боб", emoji: "🧽", provider: "fishaudio", token: "9845e056f37b470d9a1005e41c864e25", searchName: "SpongeBob", lang: "ru", requiresLatin: false, category: "Мемные персонажи" },
  { id: "fish-mr-krabs", label: "Мистер Крабс", emoji: "🦀", provider: "fishaudio", token: "f2e4e0c3796645b1b78907ce1f746445", searchName: "Mr. Krabs", lang: "ru", requiresLatin: false, category: "Мемные персонажи" },

  // ===== Чистый русский =====
  // Fish Audio говорит по-русски любым голосом. Для самой чистой речи найди
  // русскую модель в каталоге (поиск прямо в интерфейсе) и впиши её id сюда.
  // `token: null` => встроенный голос Fish Audio по умолчанию (всегда работает).
  { id: "fish-default", label: "Голос по умолчанию (Fish)", emoji: "🐟", provider: "fishaudio", token: null, lang: "ru", requiresLatin: false, category: "Русские голоса" },
];

export const ALL_VOICES: Voice[] = [...MOCK_VOICES, ...FISHAUDIO_VOICES];

export function findVoice(id: string): Voice | undefined {
  return ALL_VOICES.find((v) => v.id === id);
}

/** Voices to surface in the UI for the active provider (+ mock always shown). */
export function catalogForProvider(provider: string): Voice[] {
  if (provider === "fishaudio") return [...FISHAUDIO_VOICES, ...MOCK_VOICES];
  return MOCK_VOICES;
}
