export const KILI_HOME_QUIPS: string[] = [
  "Vanakkam! Tap me anytime for a pep talk — Paatti is watching! 🦜",
  "Plot twist: your Tamil is already better than you think.",
  "Even Kili mixed up ல, ள, and ழ yesterday. We’re safe here!",
  "No textbook stress allowed — only filter kaapi & good vibes ☕",
  "Speak Tanglish first, upgrade to Tamil later. Zero shame!",
  "One Tamil sentence on Sunday = instant favourite grandchild status 🏆",
];

export const KILI_WIN_LINES: string[] = [
  "Mass-uh! Nailed it!",
  "Paatti just smiled from 8,000 miles away!",
  "Sema! That sounded so natural!",
  "Kili is doing a happy wing-flap right now!",
  "Aiyo, look at you speaking Tamil like a pro!",
];

export const KILI_RETRY_LINES: string[] = [
  "Plot twist! Wrong button, unstoppable spirit — try again!",
  "Kili giggles softly — let’s peek at that one once more.",
  "Almost! Every slip teaches your ear something new.",
  "No stress — even native speakers pause on this one!",
];

export function pickQuip(list: string[], seed: number): string {
  return list[Math.abs(seed) % list.length];
}
