import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LESSON_FEE } from "../lib/bank";
import { MISSIONS, SCROLLS, TWISTERS, type ChallengeId, type Challenges } from "../lib/challenges";
import { Choice } from "./challenges/Parts";
import { nextTalk, TALK_GROUPS, talkLines, TALKS, type Talk } from "../lib/talks";
import { PALETTE } from "../lib/theme";
import { SCENES } from "../lib/scenes";
import { GuideBook } from "./GuideBook";
import { Stage } from "./stage/Stage";
import { useHome, useT } from "./HomeLanguage";
import { BouncyButton } from "./MotionPrimitives";

/** The conversation section: units by place, each with a guidebook and its lessons. */
export function TalkTab({ done, due, showRoman, challenges, onChallenge, onTalk, onReview }: {
  done: string[]; due: number; showRoman: boolean; challenges: Challenges; onChallenge: (id: ChallengeId) => void; onTalk: (talk: Talk) => void; onReview: () => void;
}) {
  const next = nextTalk(done);
  const home = useHome(), t = useT();
  /** Grandma’s scene is the one that exists in every language. */
  const own = (en: string) => (next?.id === "visit" ? t(en) : en);
  const wins = (id: ChallengeId) => challenges.won.filter((w) => w.startsWith(`${id}:`)).length;
  const [guide, setGuide] = useState<string | null>(null);
  const book = TALK_GROUPS.find((g) => g.id === guide);
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
      <Text style={s.title}>{t("Conversations")}</Text>
      <Text style={s.sub}>{t("Step into a scene and play your part.")} {done.length}/{TALKS.length}</Text>
      {next && (
        <View style={s.next}>
                    <Text style={s.nextTitle}>{next.icon} {own(next.title)}</Text>
          <Stage key={next.id} place={SCENES[next.id].place} them={SCENES[next.id].them} meDoes={{ gesture: "wave", mood: "happy" }} themDoes={SCENES[next.id].acts[0]} speaking={null} height={210} still label={SCENES[next.id].open} />
          <Text style={s.nextCan}>{own(`Learn to ${next.can}.`)}</Text>
          <BouncyButton onPress={() => onTalk(next)} color={PALETTE.gold} lipColor={PALETTE.goldDark}><Text style={s.start}>▶ {own("Start")}  👛 {LESSON_FEE}</Text></BouncyButton>
        </View>
      )}
      {due > 0 && (
        <View style={{ marginTop: 12 }}>
          <BouncyButton onPress={onReview} color={PALETTE.indigo} lipColor={PALETTE.indigoDark}>
            <Text style={[s.start, { color: PALETTE.white }]}>🔁 Free review · {due} phrase{due === 1 ? "" : "s"} due</Text>
          </BouncyButton>
        </View>
      )}
      {home && <Text style={[s.sub, { marginTop: 18 }]}>{t("Everything below is in English for now.")}</Text>}
      <Text style={s.section}>Speaking challenges</Text>
      <Text style={[s.sub, { marginBottom: 8 }]}>Free to play. No lines to repeat: use your own words.</Text>
      <View style={{ gap: 8 }}>
        <Choice icon="👵" title="Talk freely with Paatti" text="She answers whatever you say." right={`${wins("paatti")}/${MISSIONS.length}`} onPress={() => onChallenge("paatti")} />
        <Choice icon="🏃" title="Tongue-twister race" text="Say it fast. Every word makes you run." right={`${wins("race")}/${TWISTERS.length}`} onPress={() => onChallenge("race")} />
        <Choice icon="🦜" title="Kili’s secret message" text="Turn English into Tamil and see what they understood." right={`${wins("secret")}/${SCROLLS.length}`} onPress={() => onChallenge("secret")} />
      </View>
      <Text style={s.section}>Conversations</Text>
      {TALK_GROUPS.map((g, n) => (
        <View key={g.id} style={s.group}>
          <View style={s.head}>
            <Text style={{ fontSize: 28 }}>{g.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.unit}>UNIT {n + 1} · {g.talks.filter((t) => done.includes(t.id)).length}/{g.talks.length}</Text>
              <Text style={s.name}>{g.title} · {g.ta}</Text>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel={`Guidebook for ${g.title}`} style={s.guide} onPress={() => setGuide(g.id)}>
              <Text style={s.guideText}>📖 Guide</Text>
            </Pressable>
          </View>
          {g.talks.map((t) => {
            const finished = done.includes(t.id);
            return (
              <Pressable key={t.id} accessibilityRole="button" accessibilityLabel={`${t.title}. Learn to ${t.can}. ${finished ? "Done, free to repeat" : `${LESSON_FEE} kaasu`}`} style={s.row} onPress={() => onTalk(t)}>
                <Text style={{ fontSize: 26 }}>{t.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={s.talk}>{t.title}</Text>
                  <Text style={s.can}>{t.can.charAt(0).toUpperCase() + t.can.slice(1)}</Text>
                </View>
                <Text style={[s.count, finished && { color: PALETTE.leafDark }]}>{finished ? "✓ Again" : `👛 ${LESSON_FEE}`}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
      <Text style={[s.sub, { textAlign: "center", marginTop: 14 }]}>Repeating a finished conversation is free.</Text>
      {book && (
        <GuideBook title={`${book.title} · ${book.ta}`} showRoman={showRoman} onClose={() => setGuide(null)}
          sections={book.talks.map((t) => ({ title: `${t.icon} ${t.title}`, lines: talkLines(t) }))} />
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 23, fontWeight: "900", color: PALETTE.maroon, marginTop: 8 },
  section: { fontSize: 20, fontWeight: "900", color: PALETTE.maroon, marginTop: 20 },
  sub: { color: PALETTE.inkMuted, lineHeight: 20, marginTop: 4 },
  next: { backgroundColor: PALETTE.maroon, borderRadius: 24, borderBottomWidth: 6, borderColor: PALETTE.maroonDark, padding: 18, marginTop: 12 },
  nextLabel: { color: "#FFE5B4", fontSize: 12, fontWeight: "900", letterSpacing: 0.6 },
  nextTitle: { color: PALETTE.white, fontSize: 21, fontWeight: "900", marginTop: 4 },
  nextCan: { color: PALETTE.white, fontSize: 15, marginTop: 2, marginBottom: 12 },
  start: { fontWeight: "900", fontSize: 16, color: PALETTE.ink },
  group: { backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder, borderRadius: 20, marginTop: 12, paddingHorizontal: 14 },
  head: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 68 },
  unit: { fontSize: 12, fontWeight: "900", letterSpacing: 0.6, color: PALETTE.maroon },
  name: { fontSize: 17, fontWeight: "900", color: PALETTE.ink },
  guide: { minHeight: 44, justifyContent: "center", borderRadius: 14, backgroundColor: PALETTE.indigoBg, paddingHorizontal: 12 },
  guideText: { color: PALETTE.indigo, fontWeight: "900" },
  count: { fontWeight: "800", color: PALETTE.inkMuted, fontSize: 13 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 64, borderTopWidth: 1, borderColor: PALETTE.goldBorder, paddingVertical: 8 },
  talk: { fontSize: 16, fontWeight: "800", color: PALETTE.ink },
  can: { fontSize: 13, color: PALETTE.inkMuted, marginTop: 1 },
});
