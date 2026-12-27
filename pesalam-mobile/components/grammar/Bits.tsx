import React from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle } from "react-native";
import { playFixed, speakTamil } from "../../lib/api";
import { VOWEL_CLIPS } from "../../lib/grammar/vowelClips";
import type { Example, Tone } from "../../lib/grammar/lessons";
import { BOOK_ONLY, spokenOf } from "../../lib/grammar/spoken";
import { PALETTE } from "../../lib/theme";
import { useSound, useT } from "../HomeLanguage";

export const TONE: Record<Tone, { ink: string; bg: string }> = {
  red: { ink: PALETTE.maroon, bg: "#FBE6E9" }, blue: { ink: PALETTE.indigo, bg: PALETTE.indigoBg }, green: { ink: PALETTE.leafDark, bg: PALETTE.leafBg },
  gold: { ink: "#8A5200", bg: "#FFF0CC" }, plum: { ink: PALETTE.plum, bg: "#F3E8F8" },
};

/** Schools name a dotted consonant with இ before it: க் is said “ik”. */
export const hear = (ta: string) => void (VOWEL_CLIPS[ta] ? playFixed(VOWEL_CLIPS[ta]) : speakTamil(/^[க-ஹ]்$/u.test(ta) ? `இ${ta}` : ta, { teacher: "friend", slow: true }));
/** Plays vowels one after the other. */
export const hearInTurn = ([first, ...rest]: string[]) => void playFixed(VOWEL_CLIPS[first], rest.length ? () => hearInTurn(rest) : undefined);

/** A Tamil word with the part the rule is about in colour. */
export function Marked({ word, tone, style }: { word: Example; tone: Tone; style?: StyleProp<TextStyle> }) {
  const [before, mark, after] = word.parts ?? [word.ta, "", ""];
  return <Text style={[b.ta, style]}>{before}{!!mark && <Text style={{ color: TONE[tone].ink, backgroundColor: TONE[tone].bg }}>{mark}</Text>}{after}</Text>;
}

/** The written word, how to say it, what it means, and the form people use at home when that is different. */
export function WordTile({ word, tone, old, guide = true }: { word: Example; tone: Tone; old?: boolean; guide?: boolean }) {
  const t = useT(), sound = useSound();
  const home = spokenOf(word.ta), book = old || BOOK_ONLY.has(word.ta);
  return (
    <View style={[b.tile, { padding: 0, paddingHorizontal: 0, paddingVertical: 0 }]}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${word.ta}. ${word.en ?? ""}${book ? ". Book Tamil" : ""}`} style={{ minHeight: 48, justifyContent: "center", paddingHorizontal: 12, paddingVertical: 6 }} onPress={() => hear(word.ta)}>
        <Marked word={word} tone={tone} />
        {guide && <Text style={b.say}>{sound(word.ta)}</Text>}
        {!!word.en && <Text style={b.en}>{t(word.en)}</Text>}
        {book && <Text style={[b.say, { color: "#8A5200" }]}>{t("📜 Book Tamil")}</Text>}
      </Pressable>
      {!!home && !book && <Pressable accessibilityRole="button" accessibilityLabel={`At home: hear ${home}`} style={{ minHeight: 44, justifyContent: "center", paddingHorizontal: 12, borderTopWidth: 1, borderColor: PALETTE.goldBorder }} onPress={() => hear(home)}>
        <Text style={[b.en, { fontWeight: "800" }]}>🗣️ {home}{guide && <Text style={b.say}>  {sound(home)}</Text>}</Text>
      </Pressable>}
    </View>
  );
}

export function RuleBox({ children, title = "THE RULE" }: { children: React.ReactNode; title?: string }) {
  const t = useT();
  return <View style={b.rule}><Text style={b.label}>📏 {t(title)}</Text><Text style={b.ruleText}>{children}</Text></View>;
}
export function Tip({ children }: { children: React.ReactNode }) {
  const t = useT();
  return <View style={b.tip}><Text style={[b.label, { color: PALETTE.leafDark }]}>💡 {t("QUICK TIP")}</Text><Text style={b.ruleText}>{children}</Text></View>;
}

export const b = StyleSheet.create({
  ta: { fontSize: 22, lineHeight: 34, fontWeight: "900", color: PALETTE.ink },
  en: { fontSize: 14, lineHeight: 20, color: PALETTE.ink },
  say: { fontSize: 13, lineHeight: 19, fontWeight: "600", color: PALETTE.inkMuted },
  tile: { maxWidth: "100%", minHeight: 48, justifyContent: "center", backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
  label: { fontSize: 12, fontWeight: "900", letterSpacing: 0.6, color: PALETTE.maroon },
  rule: { backgroundColor: PALETTE.ivoryMission, borderWidth: 2, borderColor: PALETTE.gold, borderRadius: 18, padding: 14, gap: 4 },
  ruleText: { fontSize: 16, lineHeight: 24, color: PALETTE.ink, fontWeight: "600" },
  tip: { backgroundColor: PALETTE.leafBg, borderWidth: 2, borderColor: PALETTE.leafGreen, borderRadius: 18, padding: 14, gap: 4 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  center: { textAlign: "center" },
  option: { minHeight: 54, justifyContent: "center", backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 8 },
  right: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  wrong: { backgroundColor: PALETTE.errorBg, borderColor: PALETTE.error },
});
