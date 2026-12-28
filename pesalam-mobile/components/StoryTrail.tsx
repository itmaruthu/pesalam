import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import type { Unit } from "../lib/lessons";
import type { ProgressState } from "../lib/progress";
import { beatsSeen, CHAPTERS, chapterOpen, chapterUnits, landCount, nextStep, nodeDone, type Chapter } from "../lib/story";
import { EXAMPLES } from "../lib/examples";
import { useHome, useSound, useT } from "./HomeLanguage";
import { PALETTE, TINAI_THEMES } from "../lib/theme";
import { GuideBook } from "./GuideBook";
import { Actor } from "./stage/Actor";
import type { PlaceId } from "./stage/Places";
import { Stage } from "./stage/Stage";
import { KolamPath, type Pulli } from "./KolamPath";
import { BouncyButton } from "./MotionPrimitives";

const WIND = [52, 72, 92, 72]; // How far the middle of each stop sits from the left, so the path bends.
const NODE = 60;

/** The palm leaf: words appear as lands are completed. */
export function LostVerse({ scrolls }: { scrolls: string[] }) {
  const words = CHAPTERS.slice(1, 5);
  return (
    <View style={s.verse} accessible accessibilityLabel={`Lost verse: ${words.filter((c) => scrolls.includes(c.id)).length} of 4 words found`}>
      {words.map((c) => (
        <Text key={c.id} style={[s.verseWord, !scrolls.includes(c.id) && s.lost]}>{scrolls.includes(c.id) ? c.found.ta : "〰️〰️"}</Text>
      ))}
    </View>
  );
}

/** One unit’s lessons, each a dot that the kolam loops around, with its word beside it. */
function Stops({ unit: u, progress, step, ground, onLesson }: {
  unit: Unit; progress: ProgressState; step: ReturnType<typeof nextStep>; ground: { bg: string; lip: string }; onLesson: (unit: Unit, index: number) => void;
}) {
  const t = useT(), sound = useSound(), home = useHome();
  const roomy = useWindowDimensions().width >= 350; // On the narrowest phones the word needs the traveller’s place.
  const [rows, setRows] = useState<Record<number, number>>({}); // The middle of each row, once laid out.
  const stops: Pulli[] = u.phrases.flatMap((_, i) => (rows[i] === undefined ? [] : [{ x: WIND[i % WIND.length], y: rows[i] }]));
  const at = step?.kind === "lesson" && step.unit.id === u.id ? step.index : -1;
  const reached = at >= 0 ? at + 1 : u.phrases.filter((_, i) => nodeDone(progress, u.id, i)).length;
  return (
    <View style={{ paddingVertical: 14 }}>
      {stops.length === u.phrases.length && <KolamPath stops={stops} reached={reached} />}
      {u.phrases.map((ph, i) => {
        const complete = nodeDone(progress, u.id, i), now = at === i;
        const spoke = progress.skills.speak.includes(ph.ta), wrote = progress.skills.write.includes(ph.ta);
        return (
          <View key={ph.ta} style={[s.stop, { paddingLeft: WIND[i % WIND.length] - NODE / 2 }]}
            onLayout={({ nativeEvent: { layout } }) => { const y = layout.y + layout.height / 2; setRows((r) => (r[i] === y ? r : { ...r, [i]: y })); }}>
            <Pressable accessibilityRole="button" disabled={!complete && !now}
              accessibilityLabel={`Lesson ${i + 1}: ${ph.roman}, ${ph.en}. ${complete ? "Done" : now ? "Next lesson" : "Locked"}`}
              onPress={() => onLesson(u, i)}
              style={({ pressed }) => [s.node, { backgroundColor: ground.bg }, complete && s.nodeDone, now && s.nodeNow, pressed && { transform: [{ scale: 0.94 }] }]}>
              <Text style={[s.nodeMark, complete && { color: ground.lip }, now && { color: PALETTE.ink }]}>{complete ? "✓" : ph.letter ? ph.letter.char : now ? "▶" : "🔒"}</Text>
            </Pressable>
            <View style={[s.words, !complete && !now && s.nodeShut]}>
              {now && <Text style={s.startTag}>{t("START")}</Text>}
              <Text style={s.nodeTa} numberOfLines={2}>{ph.ta}</Text>
              {home && progress.prefs.showRoman && <Text style={s.nodeSound} numberOfLines={2}>{sound(ph.ta, ph.roman)}</Text>}
              <Text style={s.nodeEn} numberOfLines={2}>{complete && (spoke || wrote) ? `${spoke ? "🎙️" : ""}${wrote ? "✍️" : ""}` : t(ph.en)}</Text>
            </View>
            {now && roomy && <View style={s.traveller}><Actor who="kid" x={35} floor={104} facing="left" gesture="wave" mood="happy" scale={0.62} /></View>}
          </View>
        );
      })}
    </View>
  );
}

/** Seven lands along the top, and the chosen one below: its picture, what happens next, and its path. */
export function StoryTrail({ progress, onLesson, onScroll, onContinue, price, due, onReview }: {
  progress: ProgressState;
  onLesson: (unit: Unit, index: number) => void;
  onScroll: (chapter: Chapter) => void;
  /** Goes on with the next lesson or scroll. */ onContinue: () => void; /** What that costs. */ price: number;
  /** Phrases to repeat today. */ due: number; onReview: () => void;
}) {
  const t = useT(), sound = useSound();
  const step = nextStep(progress);
  const [picked, setPicked] = useState<string | null>(null);
  const [guide, setGuide] = useState<Unit | null>(null);
  useEffect(() => setPicked(null), [step?.chapter.id]); // A land just opened: go there.
  const c = CHAPTERS.find((x) => x.id === picked) ?? step?.chapter ?? CHAPTERS[CHAPTERS.length - 1];
  const theme = TINAI_THEMES[c.tinai];
  const open = chapterOpen(progress, c), done = progress.scrolls.includes(c.id), here = step?.chapter.id === c.id;
  const { total, done: finished } = landCount(progress, c);
  const ready = done || finished === total;
  const next = here && step?.kind === "lesson" ? step.unit.phrases[step.index] : null;
  const before = CHAPTERS[CHAPTERS.indexOf(c) - 1];

  return (
    <View style={{ marginTop: 6 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -18 }} contentContainerStyle={s.lands}>
        {CHAPTERS.map((x) => {
          const on = x.id === c.id, unlocked = chapterOpen(progress, x), won = progress.scrolls.includes(x.id);
          return (
            <Pressable key={x.id} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${t(x.name)}. ${won ? "Done" : unlocked ? "Open" : "Locked"}`} onPress={() => setPicked(x.id)} style={s.stamp}>
              <View style={[s.seal, { backgroundColor: unlocked ? TINAI_THEMES[x.tinai].bg : PALETTE.disabled }, on && s.sealOn]}>
                <Text style={[{ fontSize: 24 }, !unlocked && { opacity: 0.45 }]}>{x.icon}</Text>
                {(won || !unlocked) && <Text style={s.badge}>{won ? "🏆" : "🔒"}</Text>}
              </View>
              <Text numberOfLines={1} style={[s.stampName, on && { color: PALETTE.maroon, fontWeight: "900" }]}>{t(x.name)}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={[s.hero, { backgroundColor: open ? theme.lip : PALETTE.inkMuted }]}>
        <Stage key={c.id} place={c.tinai as PlaceId} them="paatti" themHere={false} meHere={open} meDoes={{ gesture: "wave", mood: "happy" }} themDoes={{ gesture: "rest", mood: "calm" }} speaking={null} height={164} still label={`${c.name}, ${c.land}`} />
        <View style={{ padding: 16, paddingTop: 12 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Text accessibilityRole="header" style={[s.name, { flex: 1 }]}>{c.ta}, {t(c.name)}</Text>
            {open && <Text style={s.count}>{done ? "🏆" : `${finished}/${total}`}</Text>}
          </View>
          <Text style={s.sub}>{t(c.land)}</Text>
          <Text style={s.tale}>{open ? t(beatsSeen(progress, c).at(-1) ?? c.arrival) : t(`Finish ${before?.name} to find the way here`)}</Text>
          {here && (
            <View style={{ marginTop: 14 }}>
              <BouncyButton onPress={onContinue} color={PALETTE.gold} lipColor={PALETTE.goldDark}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12, alignSelf: "stretch" }}>
                  <Text style={{ fontSize: 24, color: PALETTE.ink }}>{next ? "▶" : "📜"}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={s.goBig}>{next ? next.ta : t("Open the scroll")}</Text>
                    <Text style={s.goSmall}>{next && progress.prefs.showRoman ? `${sound(next.ta, next.roman)}, ` : ""}{t(next ? next.en : c.scroll.title)}</Text>
                  </View>
                  {!!next && price > 0 && <Text style={s.goBig}>👛 {price}</Text>}
                </View>
              </BouncyButton>
            </View>
          )}
          {!here && !open && <Pressable accessibilityRole="button" style={s.toNow} onPress={() => setPicked(null)}><Text style={s.toNowText}>{t("Go to my land")}</Text></Pressable>}
        </View>
      </View>
      {!step && <Text style={s.last}>{t("📜 You restored the lost verse!")}</Text>}

      {due > 0 && (
        <View style={{ marginTop: 12 }}>
          <BouncyButton onPress={onReview} color={PALETTE.indigo} lipColor={PALETTE.indigoDark}>
            <Text style={s.review}>{t(`🔁 Memory Boost: ${due} due phrase${due > 1 ? "s" : ""}`)}</Text>
          </BouncyButton>
        </View>
      )}

      {open && <>
        {chapterUnits(c).map((u) => (
          <View key={u.id} style={[s.ground, { backgroundColor: theme.lip }]}>
            <View style={[s.unitBar, { backgroundColor: theme.bg }]}>
              <Text style={s.unitName}>{u.icon} {t(u.title.split("·").slice(1).join("·").trim())}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`Guidebook for ${u.title}`} style={s.guide} onPress={() => setGuide(u)}>
                <Text style={s.guideText}>📖 {t("Guide")}</Text>
              </Pressable>
            </View>
            <Stops unit={u} progress={progress} step={step} ground={theme} onLesson={onLesson} />
          </View>
        ))}
        <View style={{ marginTop: 16 }}>
          <BouncyButton disabled={!ready} color={PALETTE.gold} lipColor={PALETTE.goldDark} onPress={() => onScroll(c)}>
            <Text style={s.scrollText}>{t(done ? "📜 Read the scroll again" : ready ? `📜 Open the scroll: ${c.scroll.title}` : `📜 Scroll sealed · ${total - finished} lesson${total - finished === 1 ? "" : "s"} to go`)}</Text>
          </BouncyButton>
        </View>
      </>}
      {guide && (
        <GuideBook title={guide.title} showRoman={progress.prefs.showRoman} onClose={() => setGuide(null)}
          sections={guide.phrases.map((ph, i) => ({ title: `${i + 1} · ${ph.ta}`, lines: [ph, ...EXAMPLES[guide.id][i]] }))} />
      )}
    </View>
  );
}

/** Everything the learner has uncovered, to read again. */
export function StoryJournal({ progress, onScroll, onJourney }: { progress: ProgressState; onScroll: (chapter: Chapter) => void; onJourney: () => void }) {
  const t = useT();
  const seen = CHAPTERS.filter((c) => chapterOpen(progress, c));
  return (
    <View>
      <Text accessibilityRole="header" style={s.journalTitle}>{t("The Leaf the Sea Forgot")}</Text>
      <LostVerse scrolls={progress.scrolls} />
      <Text style={s.note}>{t("The journey and its traveller are our story. Each land’s scroll retells a real Tamil tradition and names its source.")}</Text>
      {seen.map((c) => {
        const done = progress.scrolls.includes(c.id), theme = TINAI_THEMES[c.tinai];
        return (
          <View key={c.id} style={s.page}>
            <View style={[s.unitBar, { backgroundColor: theme.bg, minHeight: 56 }]}><Text style={[s.unitName, { fontSize: 18, lineHeight: 29 }]}>{c.icon} {c.ta}, {t(c.name)}</Text>{done && <Text style={{ fontSize: 22, paddingRight: 8 }}>🏆</Text>}</View>
            <View style={{ padding: 14, paddingTop: 6 }}>
              <Text style={s.story}>{t(c.arrival)}</Text>
              {beatsSeen(progress, c).map((b) => <Text key={b} style={s.story}>{t(b)}</Text>)}
              {done ? <>
                <Text style={s.story}>{t(c.ending)}</Text>
                <View style={{ marginTop: 12 }}><BouncyButton color={PALETTE.gold} lipColor={PALETTE.goldDark} onPress={() => onScroll(c)}><Text style={s.scrollText}>{t("📜 Read the scroll again")}</Text></BouncyButton></View>
              </> : <>
                <Text style={s.last}>{t("The next moment appears after your next lesson…")}</Text>
                <Pressable accessibilityRole="button" style={s.toLesson} onPress={onJourney}><Text style={s.toLessonText}>{t("Go to my next lesson")}</Text></Pressable>
              </>}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  lands: { paddingHorizontal: 14, paddingVertical: 8, gap: 4 },
  stamp: { width: 76, alignItems: "center", gap: 4 },
  seal: { width: 54, height: 54, borderRadius: 27, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "transparent" },
  sealOn: { borderColor: PALETTE.gold, transform: [{ scale: 1.08 }] },
  badge: { position: "absolute", right: -6, bottom: -4, fontSize: 15 },
  stampName: { fontSize: 13, lineHeight: 21, fontWeight: "700", color: PALETTE.inkMuted },
  hero: { borderRadius: 26, overflow: "hidden", marginTop: 4 },
  tale: { color: PALETTE.white, fontSize: 16, lineHeight: 25, marginTop: 8 },
  goBig: { fontSize: 18, lineHeight: 28, fontWeight: "900", color: PALETTE.ink },
  goSmall: { fontSize: 14, lineHeight: 22, fontWeight: "600", color: PALETTE.ink },
  toNow: { minHeight: 44, justifyContent: "center", alignSelf: "flex-start", marginTop: 6 },
  toNowText: { color: PALETTE.gold, fontSize: 16, lineHeight: 26, fontWeight: "900" },
  toLesson: { minHeight: 44, justifyContent: "center" },
  toLessonText: { color: PALETTE.indigo, fontSize: 16, lineHeight: 26, fontWeight: "900" },
  review: { color: PALETTE.white, fontWeight: "900", fontSize: 15, lineHeight: 24 },
  page: { borderRadius: 20, overflow: "hidden", backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder, marginTop: 14 },
  verse: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, backgroundColor: PALETTE.ivoryMission, borderWidth: 2, borderColor: PALETTE.gold, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 8, marginTop: 12 },
  verseWord: { fontSize: 17, lineHeight: 25, fontWeight: "900", color: PALETTE.maroon },
  lost: { opacity: 0.45 },
  name: { color: PALETTE.white, fontSize: 22, lineHeight: 34, fontWeight: "900" },
  sub: { color: PALETTE.white, fontSize: 14, lineHeight: 22, opacity: 0.9 },
  count: { color: PALETTE.white, fontWeight: "900", fontSize: 15 },
  story: { color: PALETTE.ink, fontSize: 15, lineHeight: 23, marginTop: 6 },
  last: { color: PALETTE.maroon, fontSize: 15, lineHeight: 23, fontWeight: "700", marginTop: 10 },
  unitBar: { flexDirection: "row", alignItems: "center", gap: 10, paddingLeft: 14, paddingRight: 8, paddingVertical: 8 },
  unitName: { flex: 1, color: PALETTE.white, fontWeight: "900", fontSize: 16 },
  guide: { minHeight: 44, justifyContent: "center", borderRadius: 14, backgroundColor: PALETTE.white, paddingHorizontal: 12 },
  guideText: { color: PALETTE.ink, fontWeight: "900" },
  stop: { flexDirection: "row", alignItems: "center", minHeight: 106, paddingRight: 10 },
  startTag: { alignSelf: "flex-start", fontSize: 13, lineHeight: 20, fontWeight: "900", color: PALETTE.ink, backgroundColor: PALETTE.gold, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 2, marginBottom: 4, overflow: "hidden" },
  traveller: { width: 70, height: 110, pointerEvents: "none" },
  node: { width: NODE, height: NODE, borderRadius: NODE / 2, alignItems: "center", justifyContent: "center" },
  nodeNow: { backgroundColor: PALETTE.gold },
  words: { flex: 1, marginLeft: 26 },
  ground: { borderRadius: 18, overflow: "hidden", marginTop: 16, marginHorizontal: -6 },
  nodeDone: { backgroundColor: "#FFFDF6" },
  nodeShut: { opacity: 0.8 },
  nodeMark: { fontSize: 25, lineHeight: 36, fontWeight: "900", color: PALETTE.white },
  nodeTa: { fontSize: 18, lineHeight: 28, fontWeight: "900", color: PALETTE.white },
  nodeSound: { fontSize: 14, lineHeight: 22, fontWeight: "700", color: PALETTE.ivoryMission },
  nodeEn: { fontSize: 14, lineHeight: 21, color: PALETTE.white },
  scrollText: { fontWeight: "900", color: PALETTE.ink, textAlign: "center" },
  journalTitle: { fontSize: 23, fontWeight: "900", color: PALETTE.maroon },
  note: { color: PALETTE.inkMuted, lineHeight: 19, marginTop: 10 },
});
