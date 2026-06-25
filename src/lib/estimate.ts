/**
 * Rough estimate of how long a phrase takes to speak. Pure + browser-safe, so
 * the editor can lay out the preview timeline before any real audio exists.
 */
export function estimateSpeechSeconds(text: string): number {
  const clean = text.trim();
  if (!clean) return 0.6;
  const chars = clean.length;
  // ~14 chars/sec conversational pace, small floor + per-message base.
  return Math.min(12, Math.max(0.8, 0.5 + chars / 14));
}
