import React, { useState } from "react";
import { useSound, useT } from "./HomeLanguage";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { speakTamil } from "../lib/api";
import { REWARD } from "../lib/bank";
import { HEROES } from "../lib/heroes";
import { playSfx } from "../lib/sfx";
import { CHAPTERS, type Chapter } from "../lib/story";
import { PALETTE, TINAI_THEMES } from "../lib/theme";
import { BouncyButton, ConfettiBurst } from "./MotionPrimitives";

const read = (text: string, slow = false) => void speakTamil(text, { teacher: "narrator", slow }).catch(() => {});

/** The last step of a land: read a short Tamil passage, answer from understanding, and win its lost word. */
export function StoryScroll({ chapter, replay, onFinish, onExit }: {
  chapter: Chapter;
  replay: boolean;
  onFinish: () => void;
  onExit: () => void;
}) {
  const { scroll, found } = chapter;
  const theme = TINAI_THEMES[chapter.tinai];
  const t = useT(), sound = useSound();
  const [stage, setStage] = useState(-1); // -1 reading, then one per question, then the ending
  const [shown, setShown] = useState<number[]>([]);
  const [missed, setMissed] = useState<number[]>([]);
  const [right, setRight] = useState(false);
  const [peek, setPeek] = useState(false);
  const q = scroll.questions[stage];
  const done = stage >= scroll.questions.length;
  const next = CHAPTERS[CHAPTERS.indexOf(chapter) + 1];
  const newHero = HEROES.find((h) => h.from === chapter.id);

  const passage = scroll.lines.map((l, i) => (
    <View key={i} style={s.line}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Read aloud: ${l.ta}`} style={s.ear} onPress={() => read(l.ta)}><Text style={{ fontSize: 20 }}>🔊</Text></Pressable>
      <Pressable style={{ flex: 1 }} accessibilityRole="button" accessibilityHint="Shows or hides the meaning"
        onPress={() => setShown((all) => (all.includes(i) ? all.filter((n) => n !== i) : [...all, i]))}>
        <Text style={s.ta}>{l.ta}</Text>
        {shown.includes(i) && <Text style={s.en}>{t(l.en)}</Text>}
      </Pressable>
    </View>
  ));

  return (
    <View style={s.outer}>
      <View style={s.page}>
        <ConfettiBurst triggerKey={done ? 1 : 0} />
        <View style={s.top}>
          <Pressable accessibilityRole="button" accessibilityLabel="Close" style={s.close} onPress={onExit}><Text style={s.closeText}>✕</Text></Pressable>
          <Text style={s.where}>{chapter.icon} {chapter.ta} · {t(done ? "Land complete" : "Reading scroll")}</Text>
          <View style={{ width: 44 }} />
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
          {stage < 0 && <>
            <Text style={s.title}>{t(scroll.title)}</Text>
            <Text style={s.source}>{t(scroll.kind)} · {t(scroll.source)}</Text>
            <View style={s.leaf}>{passage}</View>
            <Text style={s.hint}>{t("Tap 🔊 to hear a line. Tap a line to see its meaning.")}</Text>
          </>}
          {q && <>
            <Text style={s.source}>{t(`Question ${stage + 1} of ${scroll.questions.length}`)}</Text>
            <View style={s.asked}>
              <Pressable accessibilityRole="button" accessibilityLabel="Hear the question" style={s.ear} onPress={() => read(q.ta)}><Text style={{ fontSize: 20 }}>🔊</Text></Pressable>
              <View style={{ flex: 1 }}>
                <Text style={s.title}>{q.ta}</Text>
                <Text style={s.en}>{t(q.en)}</Text>
              </View>
            </View>
            {q.options.map((o, i) => {
              const good = right && i === q.answer, bad = missed.includes(i);
              return (
                <Pressable key={o.ta} accessibilityRole="button" disabled={right || bad} style={[s.option, good && s.good, bad && s.bad]}
                  onPress={() => {
                    if (i === q.answer) { playSfx("win"); setRight(true); setPeek(false); }
                    else { playSfx("wrong"); setMissed([...missed, i]); setPeek(true); }
                  }}>
                  <Text style={s.optionTa}>{good ? "✓ " : bad ? "✕ " : ""}{o.ta}</Text>
                  {(good || bad) && <Text style={s.en}>{t(o.en)}</Text>}
                </Pressable>
              );
            })}
            {!right && missed.length > 0 && <Text style={s.hint}>{t("Not that one. The answer is in the passage. Read it once more!")}</Text>}
            <Pressable accessibilityRole="button" style={s.peek} onPress={() => setPeek(!peek)}><Text style={s.peekText}>{t(peek ? "Hide the passage" : "📜 Look at the passage again")}</Text></Pressable>
            {peek && <View style={s.leaf}>{passage}</View>}
          </>}
          {done && <>
            <View style={[s.word, { backgroundColor: theme.bg }]}>
              <Text style={s.wordLabel}>{t("The leaf remembers")}</Text>
              <Text style={s.wordTa}>{found.ta}</Text>
              <Text style={s.wordEn}>{sound(found.ta)} · {t(found.en)}</Text>
              <Pressable accessibilityRole="button" style={s.ear} onPress={() => read(found.ta, true)}><Text style={{ fontSize: 24 }}>🔊</Text></Pressable>
            </View>
            {!replay && <Text style={s.prize}>{t(`🪙 +${REWARD.land} kaasu`)} · {t("🎭 1 avatar change")}{newHero ? ` · ${t(`${newHero.name} unlocked`)}` : ""}</Text>}
            <Text style={s.story}>{t(chapter.ending)}</Text>
            {next && <Text style={s.next}>{t("Next land")}: {next.icon} {next.ta}, {t(next.land)}</Text>}
          </>}
        </ScrollView>
        {(stage < 0 || right || done) && (
          <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={() => {
            if (done) return onExit();
            if (stage + 1 === scroll.questions.length) { playSfx("fanfare"); onFinish(); }
            setStage(stage + 1); setMissed([]); setRight(false); setPeek(false);
          }}>
            <Text style={s.go}>{t(done ? (next ? "Follow the footprints" : "Close the story") : stage < 0 ? "I’m ready for the questions" : "Continue")}</Text>
          </BouncyButton>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  outer: { flex: 1, alignItems: "center", backgroundColor: PALETTE.ivory },
  page: { flex: 1, width: "100%", maxWidth: 540, paddingHorizontal: 18, paddingTop: 46, paddingBottom: 26 },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  closeText: { fontSize: 21, fontWeight: "900", color: PALETTE.ink },
  where: { fontWeight: "900", color: PALETTE.ink },
  title: { fontSize: 22, lineHeight: 30, fontWeight: "900", color: PALETTE.maroon },
  source: { color: PALETTE.inkMuted, fontWeight: "700", fontSize: 13, marginTop: 4 },
  leaf: { backgroundColor: PALETTE.ivoryMission, borderRadius: 18, borderWidth: 2, borderColor: PALETTE.gold, paddingVertical: 8, paddingHorizontal: 8, marginTop: 14 },
  line: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 8 },
  ear: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  ta: { fontSize: 19, lineHeight: 29, fontWeight: "700", color: PALETTE.ink },
  en: { fontSize: 14, lineHeight: 20, color: PALETTE.inkMuted, marginTop: 2 },
  hint: { color: PALETTE.inkMuted, textAlign: "center", marginTop: 12 },
  asked: { flexDirection: "row", alignItems: "center", marginVertical: 12 },
  option: { minHeight: 58, justifyContent: "center", backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder, borderRadius: 16, padding: 12, marginTop: 10 },
  optionTa: { fontSize: 18, lineHeight: 26, fontWeight: "800", color: PALETTE.ink },
  good: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  bad: { backgroundColor: PALETTE.errorBg, borderColor: PALETTE.error },
  peek: { alignSelf: "center", padding: 14 },
  peekText: { color: PALETTE.indigo, fontWeight: "800" },
  word: { alignItems: "center", borderRadius: 24, padding: 22, marginTop: 10 },
  wordLabel: { color: PALETTE.white, fontWeight: "900", fontSize: 12, letterSpacing: 1 },
  wordTa: { color: PALETTE.white, fontWeight: "900", fontSize: 36, lineHeight: 52, textAlign: "center", marginTop: 8 },
  wordEn: { color: PALETTE.white, fontSize: 16, textAlign: "center" },
  prize: { fontWeight: "900", color: PALETTE.leafDark, textAlign: "center", marginTop: 14 },
  story: { fontSize: 17, lineHeight: 26, color: PALETTE.ink, marginTop: 14 },
  next: { fontWeight: "900", color: PALETTE.maroon, marginTop: 14, fontSize: 16 },
  go: { color: PALETTE.white, fontWeight: "900", fontSize: 17 },
});
