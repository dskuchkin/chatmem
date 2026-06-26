import { FishAudioTtsProvider } from "./fishaudio";
import { MockTtsProvider } from "./mock";
import { TtsProvider } from "./types";

let cached: TtsProvider | null = null;

/** The active provider, chosen by the TTS_PROVIDER env var (default: mock). */
export function getTtsProvider(): TtsProvider {
  if (cached) return cached;
  const name = (process.env.TTS_PROVIDER || "mock").toLowerCase();
  cached = name === "fishaudio" ? new FishAudioTtsProvider() : new MockTtsProvider();
  return cached;
}

export function activeProviderName(): string {
  return (process.env.TTS_PROVIDER || "mock").toLowerCase();
}

export * from "./types";
