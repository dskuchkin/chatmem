// Telegram-style doodle wallpaper, generated as an inline SVG data URI so it
// works identically in the browser <Player> and the server renderer (no asset
// files to load). Scattered simple glyphs at low opacity, like the default
// Telegram chat background pattern.

interface Glyph {
  d: string; // path in a 24x24 box
  x: number;
  y: number;
  s: number; // scale
  r: number; // rotation (deg)
}

const HEART =
  "M12 21s-6.6-4.4-9.2-8.6C1 9.6 2.6 5.6 6.4 5.6 8.6 5.6 11 7.2 12 9.2c1-2 3.4-3.6 5.6-3.6 3.8 0 5.4 4 3.6 6.8C18.6 16.6 12 21 12 21z";
const STAR =
  "M12 3l2.7 5.9 6.3.6-4.8 4.2 1.5 6.2L12 16.8 6.3 20l1.5-6.2L3 9.5l6.3-.6z";
const BOLT = "M13 2L4 14h6l-1 8 9-12h-6z";
const MOON = "M13 2a9 9 0 109 9 7 7 0 01-9-9z";
const RING = "M12 3a9 9 0 100 18 9 9 0 000-18zm0 3a6 6 0 110 12 6 6 0 010-12z";
const NOTE =
  "M9 18a2.2 2.2 0 11-4.4 0 2.2 2.2 0 014.4 0zm11-2a2.2 2.2 0 11-4.4 0 2.2 2.2 0 014.4 0zM9 16V5l11-2.2V14";

const GLYPHS: Glyph[] = [
  { d: HEART, x: 28, y: 36, s: 1.1, r: -12 },
  { d: STAR, x: 150, y: 22, s: 1.0, r: 8 },
  { d: BOLT, x: 250, y: 50, s: 1.0, r: 0 },
  { d: NOTE, x: 70, y: 130, s: 0.95, r: 6 },
  { d: RING, x: 200, y: 120, s: 1.1, r: 0 },
  { d: MOON, x: 280, y: 170, s: 1.0, r: 18 },
  { d: STAR, x: 30, y: 210, s: 0.85, r: -10 },
  { d: HEART, x: 160, y: 230, s: 1.0, r: 14 },
  { d: BOLT, x: 250, y: 260, s: 0.9, r: -6 },
  { d: RING, x: 110, y: 285, s: 0.8, r: 0 },
  { d: MOON, x: 12, y: 110, s: 0.8, r: -8 },
  { d: NOTE, x: 215, y: 195, s: 0.7, r: 0 },
];

const TILE = 320;

export function doodleBackground(color: string, opacity: number): string {
  const items = GLYPHS.map(
    (g) =>
      `<g transform="translate(${g.x} ${g.y}) scale(${g.s}) rotate(${g.r})"><path d="${g.d}"/></g>`,
  ).join("");
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${TILE}' height='${TILE}' viewBox='0 0 ${TILE} ${TILE}'>` +
    `<g fill='${color}' fill-opacity='${opacity}'>${items}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
