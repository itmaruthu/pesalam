export const KILI_HOME_QUIPS: string[] = [
  "Vanakkam! Poke my belly for Tamil wisdom — or gossip about Paatti! 🦜",
  "Breaking news: your cousin still only says 'Okay Paatti'. You’re winning!",
  "If you mix up ல, ள, and ழ, blame Tamil’s 2,000-year-old tongue twisters 😂",
  "Zero textbook tears here — only filter kaapi & sambar energy ☕",
  "Rule #1: Say it in Tanglish if stuck. Rule #2: Pet Kili for extra luck!",
  "One Tamil phrase on Sunday call = instant favourite grandchild upgrade 🏆",
];

export const KILI_WIN_LINES: string[] = [
  "Mass-uh! Even Paatti paused her filter kaapi to applaud! ☕👏",
  "Sema! That sounded straight out of Madurai!",
  "BOOM! +100% Favourite Grandchild Energy! 🏆",
  "Kili is doing a victory moonwalk on the mango branch! 🦜💃",
  "Aiyo, look at you flexing Tamil like a movie hero!",
];

export const KILI_RETRY_LINES: string[] = [
  "Aiyo! Kili accidentally ordered 47 idlis instead of water 😂 Try again!",
  "Plot twist: wrong button, unstoppable Tamil spirit! Give it another whack!",
  "Oops! Even Kili’s beak slipped on that one — peek closely!",
  "No tension! Every mistake gives Kili an extra feather ✨",
];

export const KILI_CATCH_WIN: string[] = [
  "NOM NOM! Sweet Tamil mango! 🥭",
  "Bullseye! Beak-catch champion! 🦜✨",
  "Yum! Brain +10, Hunger -10!",
  "Sema catch! Faster next round! ⚡",
];

export const KILI_CATCH_MISS: string[] = [
  "Aiyo! That was a spicy green chilli, not the right mango! 🌶️😂",
  "Bonk! Missed the branch — keep your eyes peeled!",
  "Kili ducked! Wrong letter landed on my head! 🥥",
];

export const VICTORY_TITLES: string[] = [
  "Certified Paatti Favourite 🏆",
  "Filter Kaapi Legend ☕",
  "Grandmaster of ழ 🦜",
  "Sunday Call Superstar 📞",
];

export function pickQuip(list: string[], seed: number): string {
  return list[Math.abs(seed) % list.length];
}
