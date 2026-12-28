import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { WORLDS, type WorldId } from "../lib/catch";
import { TOPICS, type Topic } from "../lib/quizMaker";
import { PALETTE } from "../lib/theme";
import { CatchScene, SCENE } from "./CatchScene";
import { Choice } from "./challenges/Parts";
import { useHome, useT } from "./HomeLanguage";

/** Every game in one place. */
export function PlayTab({ stars, best, pieces, onCatch, onQuiz, onAdventure, onRiver }: {
  stars: Record<string, number>; best: number; pieces: number;
  onCatch: (world: WorldId) => void; onQuiz: (topic: Topic) => void; onAdventure: () => void; onRiver: () => void;
}) {
  const t = useT(), home = useHome();
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
      <Text accessibilityRole="header" style={s.title}>{t("Catch the word")}</Text>
      <View style={s.grid}>
        {WORLDS.map((w) => {
          const won = stars[w.id] ?? 0;
          return (
            <Pressable key={w.id} accessibilityRole="button" accessibilityLabel={`${t(w.name)}. ${t(w.how)} ${won}/3`} onPress={() => onCatch(w.id)}
              style={({ pressed }) => [s.world, { backgroundColor: SCENE[w.id].frame, borderColor: SCENE[w.id].deep }, pressed && s.down]}>
              <View style={s.picture}><CatchScene world={w.id} crop /><Text style={{ fontSize: 40 }}>{w.icon}</Text></View>
              <View style={{ padding: 10 }}>
                <Text style={s.name}>{t(w.name)}</Text>
                <Text style={s.won}>{"★".repeat(won)}{"☆".repeat(3 - won)}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <Text accessibilityRole="header" style={s.title}>{t("Quiz")}</Text>
      <Text style={s.note}>{t("Ten new questions every time.")}{best > 0 ? ` ${t(`Best: ${Math.min(10, best)} of 10`)}` : ""}</Text>
      <View style={s.topics}>
        {TOPICS.map((x, i) => (
          <Pressable key={x.id} accessibilityRole="button" accessibilityLabel={t(x.name)} onPress={() => onQuiz(x.id)}
            style={({ pressed }) => [s.topic, i === 0 && s.first, pressed && s.down]}>
            <Text style={{ fontSize: i ? 24 : 30 }}>{x.icon}</Text>
            <Text style={[s.topicText, i === 0 && { color: PALETTE.white, fontSize: 18, lineHeight: 28 }]}>{t(x.name)}</Text>
          </Pressable>
        ))}
      </View>

      <Text accessibilityRole="header" style={s.title}>{t("Longer adventures")}</Text>
      <View style={{ gap: 10, marginTop: 8 }}>
        <Choice icon="📜" title={t("Kili’s Adventure")} text={t("Find eight palm leaves and build a village.")} right={`${pieces}/8`} onPress={onAdventure} />
        <Choice icon="🚣" title={t("River Run")} text={t(home ? "Steer the boat with Tamil words. In English for now." : "Steer the boat with Tamil words.")} onPress={onRiver} />
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 22, lineHeight: 34, fontWeight: "900", color: PALETTE.maroon, marginTop: 14 },
  note: { fontSize: 15, lineHeight: 23, color: PALETTE.inkMuted },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 8 },
  world: { flexGrow: 1, flexBasis: "45%", borderRadius: 22, borderBottomWidth: 6, overflow: "hidden" },
  picture: { height: 104, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  name: { color: PALETTE.white, fontSize: 16, lineHeight: 26, fontWeight: "900" },
  won: { color: "#FFE08A", fontSize: 17, lineHeight: 22, letterSpacing: 2 },
  down: { transform: [{ translateY: 3 }] },
  topics: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 10 },
  topic: { flexGrow: 1, flexBasis: "45%", minHeight: 60, flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 18, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, backgroundColor: PALETTE.white, paddingHorizontal: 14 },
  first: { flexBasis: "100%", minHeight: 68, justifyContent: "center", backgroundColor: PALETTE.indigo, borderColor: PALETTE.indigoDark },
  topicText: { flexShrink: 1, fontSize: 16, lineHeight: 26, fontWeight: "800", color: PALETTE.ink },
});
