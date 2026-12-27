import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { NextStep } from "../lib/story";
import { LESSON_FEE } from "../lib/bank";
import { useT } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";
import { BouncyButton } from "./MotionPrimitives";

/** What the lesson earned, what happens next in the story, and a button to find out more. */
export function LessonEnding({ reward, beat, next, onNext, onMap }: {
  reward: number; beat: string; next: NextStep; onNext: () => void; onMap: () => void;
}) {
  const t = useT();
  return (
    <View style={{ width: "100%" }}>
      <Text style={s.coins}>{t(`🪙 +${reward} kaasu saved`)}</Text>
      <View style={s.leaf}>
        <Text style={s.label}>{t("AND THEN…")}</Text>
        <Text style={s.beat}>{t(beat)}</Text>
      </View>
      {next && (
        <BouncyButton onPress={onNext} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}>
          <Text style={s.go}>{next.kind === "scroll" ? t("📜 Open the scroll →") : `${t("What happens next?")} → 👛 ${LESSON_FEE}`}</Text>
        </BouncyButton>
      )}
      <Pressable accessibilityRole="button" style={s.map} onPress={onMap}><Text style={s.mapText}>{t("Back to the map")}</Text></Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  coins: { textAlign: "center", fontWeight: "900", fontSize: 17, color: PALETTE.leafDark, marginTop: 8 },
  leaf: { backgroundColor: PALETTE.ivoryMission, borderWidth: 2, borderColor: PALETTE.gold, borderRadius: 20, padding: 18, marginVertical: 14 },
  label: { fontWeight: "900", fontSize: 12, letterSpacing: 1, color: PALETTE.maroon },
  beat: { fontSize: 18, lineHeight: 28, color: PALETTE.ink, marginTop: 6 },
  go: { color: PALETTE.white, fontWeight: "900", fontSize: 16 },
  map: { minHeight: 48, justifyContent: "center", alignItems: "center" },
  mapText: { color: PALETTE.indigo, fontWeight: "800" },
});
