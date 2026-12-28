import React, { useState } from "react";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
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

/** Seven lands in story order. The one being travelled is open; later ones stay a mystery. */
export function StoryTrail({ progress, onLesson, onScroll }: {
  progress: ProgressState;
  onLesson: (unit: Unit, index: number) => void;
  onScroll: (chapter: Chapter) => void;
}) {
  const t = useT();
  const step = nextStep(progress);
  const [openId, setOpenId] = useState<string | null | undefined>(undefined);
  const [guide, setGuide] = useState<Unit | null>(null);
  const shownId = openId === undefined ? step?.chapter.id : openId;

  return (
    <View style={{ marginTop: 8 }}>
      {CHAPTERS.map((c, n) => {
        const theme = TINAI_THEMES[c.tinai];
        const open = chapterOpen(progress, c);
        const done = progress.scrolls.includes(c.id);
        const shown = open && shownId === c.id;
        const units = chapterUnits(c);
        const { total, done: finished } = landCount(progress, c);
        const ready = done || finished === total;
        const beats = beatsSeen(progress, c);
        return (
          <View key={c.id} style={s.land}>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: shown, disabled: !open }} disabled={!open}
              onPress={() => setOpenId(shown ? null : c.id)}
              style={[s.banner, { backgroundColor: open ? theme.bg : PALETTE.disabledDark, borderBottomColor: open ? theme.lip : PALETTE.bronze }]}>
              <Text style={{ fontSize: 34 }}>{open ? c.icon : "🔒"}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[s.name, !open && s.dark]}>{c.ta} · {t(c.name)}</Text>
                <Text style={[s.sub, !open && s.dark]}>{t(open ? c.land : `Finish ${CHAPTERS[n - 1].name} to find the way here`)}</Text>
              </View>
              {open && <Text style={s.count}>{done ? "🏆" : `${finished}/${total}`}</Text>}
            </Pressable>

            {shown && (
              <View style={s.inside}>
                <Stage place={c.tinai as PlaceId} them="paatti" themHere={false} meDoes={{ gesture: "wave", mood: "happy" }} themDoes={{ gesture: "rest", mood: "calm" }} speaking={null} height={190} still label={`${c.name}, ${c.land}`} />
                <Text style={s.story}>{t(c.arrival)}</Text>
                {beats.length > 0 && <Text style={s.last}>{t(`So far: ${beats.at(-1)}`)}</Text>}
                {units.map((u) => (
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
              </View>
            )}
          </View>
        );
      })}
      {guide && (
        <GuideBook title={guide.title} showRoman={progress.prefs.showRoman} onClose={() => setGuide(null)}
          sections={guide.phrases.map((ph, i) => ({ title: `${i + 1} · ${ph.ta}`, lines: [ph, ...EXAMPLES[guide.id][i]] }))} />
      )}
    </View>
  );
}

/** Everything the learner has uncovered, to read again. */
export function StoryJournal({ progress }: { progress: ProgressState }) {
  const seen = CHAPTERS.filter((c) => chapterOpen(progress, c));
  return (
    <View style={{ marginTop: 8 }}>
      <Text style={s.journalTitle}>The Leaf the Sea Forgot</Text>
      <LostVerse scrolls={progress.scrolls} />
      <Text style={s.note}>The journey and its traveller are our story. Each land’s scroll retells a real Tamil tradition and names its source.</Text>
      {seen.map((c) => (
        <View key={c.id} style={s.inside}>
          <Text style={[s.unit, { marginTop: 0 }]}>{c.icon} {c.ta} · {c.name}</Text>
          <Text style={s.story}>{c.arrival}</Text>
          {beatsSeen(progress, c).map((b) => <Text key={b} style={s.story}>{b}</Text>)}
          {progress.scrolls.includes(c.id) ? <Text style={s.story}>{c.ending}</Text> : <Text style={s.last}>The next moment appears after your next lesson…</Text>}
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  verse: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, backgroundColor: PALETTE.ivoryMission, borderWidth: 2, borderColor: PALETTE.gold, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 8, marginTop: 12 },
  verseWord: { fontSize: 17, lineHeight: 25, fontWeight: "900", color: PALETTE.maroon },
  lost: { opacity: 0.45 },
  land: { marginTop: 12 },
  banner: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 22, borderBottomWidth: 6, padding: 14 },
  name: { color: PALETTE.white, fontSize: 19, fontWeight: "900" },
  sub: { color: PALETTE.white, fontSize: 13, marginTop: 2 },
  dark: { color: PALETTE.ink },
  count: { color: PALETTE.white, fontWeight: "900", fontSize: 15 },
  inside: { backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder, borderRadius: 20, padding: 14, marginTop: 8 },
  story: { color: PALETTE.ink, fontSize: 15, lineHeight: 23, marginTop: 6 },
  last: { color: PALETTE.maroon, fontSize: 15, lineHeight: 23, fontWeight: "700", marginTop: 10 },
  unit: { fontWeight: "900", fontSize: 16, color: PALETTE.ink, marginTop: 18 },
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
