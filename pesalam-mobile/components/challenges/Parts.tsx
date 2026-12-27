import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Say } from "../../lib/challenges";
import { PALETTE } from "../../lib/theme";
import type { MicState } from "../../lib/useMic";
import { useSound } from "../HomeLanguage";
import { PulseRing } from "../MotionPrimitives";

/** The frame every challenge shares: a way out, a title, the page and one main action below. */
export function Frame({ title, note, onExit, stage, foot, lock = false, children }: {
  title: string; note?: string; onExit: () => void; stage?: React.ReactNode; foot?: React.ReactNode; /** Stops scrolling while something is dragged. */ lock?: boolean; children: React.ReactNode;
}) {
  return (
    <View style={p.outer}>
      <View style={p.top}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" style={p.close} onPress={onExit}><Text style={p.closeText}>✕</Text></Pressable>
        <Text style={p.title} numberOfLines={1}>{title}</Text>
        <Text style={p.note}>{note}</Text>
      </View>
      {stage && <View style={p.stage}>{stage}</View>}
      <ScrollView scrollEnabled={!lock} style={{ width: "100%" }} contentContainerStyle={p.page}>{children}</ScrollView>
      {foot && <View style={p.foot}>{foot}</View>}
    </View>
  );
}

export function Mic({ state, onPress, disabled = false }: { state: MicState; onPress: () => void; disabled?: boolean }) {
  const recording = state === "recording";
  const off = disabled || state === "starting" || state === "checking";
  return (
    <View style={p.micWrap}>
      <PulseRing active={recording} color={PALETTE.coral} size={88} />
      <Pressable accessibilityRole="button" accessibilityLabel={recording ? "Stop and check" : "Record your voice"} accessibilityState={{ disabled: off }} disabled={off}
        style={[p.mic, recording && p.micOn, off && { opacity: 0.45 }]} onPress={onPress}>
        <Text style={{ fontSize: 36 }}>{recording ? "⏹️" : "🎙️"}</Text>
      </Pressable>
    </View>
  );
}

/** A Tamil line to tap and hear. */
export function Hear({ line, showRoman, onPress }: { line: Say; showRoman: boolean; onPress: () => void }) {
  const sound = useSound();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${line.ta}. ${line.en}`} style={p.hear} onPress={onPress}>
      <Text style={{ fontSize: 20 }}>🔊</Text>
      <View style={{ flex: 1 }}>
        <Text style={p.ta}>{line.ta}</Text>
        {showRoman && <Text style={p.roman}>{sound(line.ta, line.roman)}</Text>}
        <Text style={p.en}>{line.en}</Text>
      </View>
    </Pressable>
  );
}

/** One thing to choose from a list. */
export function Choice({ icon, title, text, right, onPress }: { icon: string; title: string; text: string; right?: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title}. ${text} ${right ?? ""}`} style={p.choice} onPress={onPress}>
      <Text style={{ fontSize: 30 }}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={p.choiceTitle}>{title}</Text>
        <Text style={p.en}>{text}</Text>
      </View>
      {!!right && <Text style={p.right}>{right}</Text>}
    </Pressable>
  );
}

export const p = StyleSheet.create({
  outer: { flex: 1, backgroundColor: PALETTE.ivory, alignItems: "center" },
  top: { width: "100%", maxWidth: 540, flexDirection: "row", alignItems: "center", paddingTop: 46, paddingHorizontal: 12, paddingBottom: 6 },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  closeText: { fontSize: 21, fontWeight: "900", color: PALETTE.ink },
  title: { flex: 1, fontSize: 18, fontWeight: "900", color: PALETTE.maroon },
  note: { fontSize: 13, fontWeight: "800", color: PALETTE.inkMuted, paddingRight: 6 },
  stage: { width: "100%", maxWidth: 540, paddingHorizontal: 12, paddingBottom: 10 },
  page: { width: "100%", maxWidth: 540, alignSelf: "center", paddingHorizontal: 18, paddingBottom: 24, gap: 10 },
  foot: { width: "100%", maxWidth: 540, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 24 },
  go: { color: PALETTE.white, fontWeight: "900", fontSize: 17, textAlign: "center" },
  tip: { color: PALETTE.inkMuted, fontSize: 14, lineHeight: 20, textAlign: "center" },
  lead: { fontSize: 17, lineHeight: 25, color: PALETTE.ink },
  big: { fontSize: 25, lineHeight: 32, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  label: { fontSize: 12, fontWeight: "900", letterSpacing: 0.6, color: PALETTE.maroon },
  ta: { fontSize: 20, lineHeight: 30, fontWeight: "900", color: PALETTE.ink },
  roman: { fontSize: 14, lineHeight: 20, color: PALETTE.inkMuted, fontWeight: "700" },
  en: { fontSize: 14, lineHeight: 20, color: PALETTE.ink },
  card: { backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, borderRadius: 20, padding: 14, gap: 4 },
  mine: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  link: { minHeight: 44, justifyContent: "center", alignItems: "center", paddingHorizontal: 8 },
  linkText: { color: PALETTE.indigo, fontWeight: "800", fontSize: 15 },
  row: { flexDirection: "row", gap: 16, justifyContent: "center" },
  micWrap: { height: 104, alignItems: "center", justifyContent: "center" },
  mic: { width: 84, height: 84, borderRadius: 42, alignItems: "center", justifyContent: "center", backgroundColor: PALETTE.gold, borderWidth: 3, borderBottomWidth: 6, borderColor: PALETTE.goldDark },
  micOn: { backgroundColor: PALETTE.coral, borderColor: PALETTE.coralDark },
  hear: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 56, backgroundColor: PALETTE.indigoBg, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 8 },
  choice: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 72, backgroundColor: PALETTE.white, borderWidth: 2, borderBottomWidth: 5, borderColor: PALETTE.goldBorder, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  choiceTitle: { fontSize: 17, fontWeight: "900", color: PALETTE.ink },
  right: { fontSize: 13, fontWeight: "900", color: PALETTE.leafDark, maxWidth: 90, textAlign: "right" },
  words: { flexDirection: "row", flexWrap: "wrap", gap: 4, justifyContent: "center" },
  word: { borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
  now: { backgroundColor: "#FFD66B" },
});
