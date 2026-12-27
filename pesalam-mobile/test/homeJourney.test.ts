import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { EXAMPLES } from "../lib/examples.ts";
import { HINDI_JOURNEY } from "../lib/hindiJourney.ts";
import { HOMES } from "../lib/home.ts";
import { KANNADA_JOURNEY } from "../lib/kannadaJourney.ts";
import { KILI_HOME_QUIPS, KILI_RETRY_LINES, KILI_WIN_LINES, VICTORY_TITLES } from "../lib/kiliQuips.ts";
import { UNITS } from "../lib/lessons.ts";
import { MALAYALAM_JOURNEY } from "../lib/malayalamJourney.ts";
import { BEATS, CHAPTERS } from "../lib/story.ts";
import { TELUGU_JOURNEY } from "../lib/teluguJourney.ts";
import { readStops } from "../lib/translate.ts";

const phrases = UNITS.flatMap((u) => u.phrases);
const JOURNEYS = { hi: HINDI_JOURNEY, te: TELUGU_JOURNEY, kn: KANNADA_JOURNEY, ml: MALAYALAM_JOURNEY };

for (const home of Object.values(HOMES)) {
  const has = (en: string) => {
    const hi = home.t(en);
    assert.ok(!/[A-Za-z]{2,}/.test(hi.replace(/Sarvam|XP/g, "")), `${home.id} not translated: ${en} → ${hi}`);
    assert.ok(!/\{\d\}|undefined|\uFFFD/.test(hi), hi);
    return hi;
  };

  test(`${home.id}: each stop’s meaning sits beside its own Tamil`, () => {
    assert.deepEqual(readStops(JOURNEYS[home.id].stops).map((x) => x[0]), phrases.map((p) => p.ta));
    for (const x of readStops(JOURNEYS[home.id].stops)) assert.equal(x.length, 4, x[0]);
  });
  test(`${home.id}: meanings, notes, sounds and story moments are translated and keep their Tamil`, () => {
    for (const u of UNITS) {
      for (const part of u.title.split("·")) has(part.trim());
      u.phrases.forEach((p, i) => {
        has(p.en);
        if (p.letter) for (const x of [p.letter.kind, `Sound: ${p.letter.sound}`, `Tap the letter for “${p.letter.sound}”`, `Which Tamil letter makes the sound “${p.letter.sound}”?`,
          `That sound is “${p.letter.char}” (${p.letter.sound}).`, `Look! “${p.letter.char}” starts the real word “${p.ta}” (${p.en})!`, `Look! “${p.letter.char}” is in the real word “${p.ta}” (${p.en})!`]) has(x);
        for (const x of [`Meaning: “${p.en}”.`, `How do you say “${p.en}”?`, `Snap the letters in order to form “அ” (${p.en})!`, `Correct build: ${p.ta}`]) has(x);
        for (const x of [p.note, BEATS[u.id][i]]) if (x) {
          const hi = has(x);
          for (const ta of x.match(/[\u0B80-\u0BFF]{2,}/gu) ?? []) assert.ok(hi.includes(ta), `${ta} was lost: ${hi}`);
        }
      });
    }
  });
  test(`${home.id}: two answers in one quiz never read the same translated`, () => {
    const seen = new Map<string, string>();
    for (const p of phrases) {
      const hi = home.t(p.en);
      assert.ok(!seen.has(hi) || seen.get(hi) === p.en, `${p.en} and ${seen.get(hi)} are both ${hi}`);
      seen.set(hi, p.en);
    }
  });
  test(`${home.id}: lands and Kili’s lines on the Journey are translated`, () => {
    for (const c of CHAPTERS) [c.name, c.land, c.arrival, `Finish ${c.name} to find the way here`, `📜 Open the scroll: ${c.scroll.title}`, `So far: ${BEATS[c.units[0]][0]}`].forEach(has);
    [...KILI_HOME_QUIPS, ...KILI_WIN_LINES, ...KILI_RETRY_LINES, ...VICTORY_TITLES, "📜 Scroll sealed · 15 lessons to go", "📜 Scroll sealed · 1 lesson to go", "🔁 Memory Boost: 3 due phrases →", "📖 GUIDEBOOK · 60 SENTENCES", "Step 1 · 1/5", "10 sentences to know"].forEach(has);
  });
  test(`${home.id}: every instruction inside a lesson is translated`, () => {
    let checked = 0;
    for (const file of ["LessonRunner", "PaattiCall", "LessonEnding"]) {
      const code = readFileSync(new URL(`../components/${file}.tsx`, import.meta.url), "utf8").split("StyleSheet.create")[0];
      for (const line of code.split("\n").filter((l) => !/import |accessibility|gesture|GUIDES/.test(l)))
        for (const [, en] of line.matchAll(/"([^"]*)"/g)) {
          if (!/^[^A-Za-z]*[A-Z][a-z]+.*[ !?]/.test(en) || en.includes("{")) continue;
          has(en.trim()); checked++;
        }
    }
    assert.ok(checked > 60, `${checked} lines`);
  });
  test(`${home.id}: every practice sentence is translated, and choices stay different`, () => {
    for (const id of CHAPTERS.flatMap((c) => c.units)) for (const lines of EXAMPLES[id]) {
      const hi = lines.map((x) => has(x.en));
      assert.equal(new Set(hi).size, lines.length, hi.join(", "));
    }
  });
}
