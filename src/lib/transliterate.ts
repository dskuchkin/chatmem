// Russian (Cyrillic) -> Latin transliteration tuned for *phonetic* output:
// the goal is for an English-trained meme voice (SpongeBob, Illidan, ...) to
// pronounce Russian words recognisably, with the funny accent that is the whole
// point of these reels. Not a strict GOST table — optimised for how the TTS
// engine sounds the letters out.

const MAP: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "ye", ё: "yo", ж: "zh",
  з: "z", и: "ee", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "oo", ф: "f", х: "kh", ц: "ts",
  ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu",
  я: "ya",
};

export function transliterateRuToLatin(input: string): string {
  let out = "";
  for (const ch of input) {
    const lower = ch.toLowerCase();
    if (lower in MAP) {
      const mapped = MAP[lower];
      // Preserve capitalisation for the first letter of the mapping.
      out += ch === lower ? mapped : mapped.charAt(0).toUpperCase() + mapped.slice(1);
    } else {
      out += ch;
    }
  }
  return out;
}

export function hasCyrillic(input: string): boolean {
  return /[Ѐ-ӿ]/.test(input);
}
