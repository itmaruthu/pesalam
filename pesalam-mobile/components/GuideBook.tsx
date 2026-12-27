import React from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { speakTamil, stopSpeaking } from "../lib/api";
import { useSound, useT } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";

type Row = { ta: string; roman: string; en: string };
export type GuideSection = { title: string; lines: Row[] };

/** Example sentences to look at and listen to. Used in lessons and in the guidebooks. */
export function SentenceList({ lines, showRoman }: { lines: Row[]; showRoman: boolean }) {
  const sound = useSound(), t = useT();
  return (
    <View>
      {lines.map((l) => (
        <Pressable key={l.ta} accessibilityRole="button" accessibilityLabel={`Hear ${l.ta}. ${l.en}`} style={s.row}
          onPress={() => void speakTamil(l.ta.replace("…", "")).catch(() => {})}>
          <Text style={{ fontSize: 18 }}>🔊</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.ta}>{l.ta}</Text>
            {showRoman && <Text style={s.roman}>{sound(l.ta, l.roman)}</Text>}
            <Text style={s.en}>{t(l.en)}</Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

/** Every sentence of a unit in one place, to read before a lesson or look up later. Free to open. */
export function GuideBook({ title, sections, showRoman, onClose }: {
  title: string; sections: GuideSection[]; showRoman: boolean; onClose: () => void;
}) {
  const t = useT();
  const close = () => { void stopSpeaking(); onClose(); };
  const count = sections.reduce((n, x) => n + x.lines.length, 0);
  return (
    <Modal visible animationType="slide" onRequestClose={close}>
      <View style={s.page}>
        <View style={s.top}>
          <View style={{ flex: 1 }}>
            <Text style={s.label}>{t(`📖 GUIDEBOOK · ${count} SENTENCES`)}</Text>
            <Text style={s.title}>{t(title)}</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Close guidebook" style={s.close} onPress={close}><Text style={s.closeText}>✕</Text></Pressable>
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <Text style={s.en}>{t("Tap a sentence to hear it.")}</Text>
          {sections.map((x) => (
            <View key={x.title} style={s.card}>
              <Text style={s.head}>{x.title}</Text>
              <SentenceList lines={x.lines} showRoman={showRoman} />
            </View>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, width: "100%", maxWidth: 540, alignSelf: "center", backgroundColor: PALETTE.ivory, paddingHorizontal: 18, paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  label: { fontSize: 12, fontWeight: "900", letterSpacing: 0.6, color: PALETTE.maroon },
  title: { fontSize: 21, fontWeight: "900", color: PALETTE.ink },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  closeText: { fontSize: 21, fontWeight: "900", color: PALETTE.ink },
  card: { backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder, borderRadius: 20, padding: 14, marginTop: 12 },
  head: { fontSize: 17, lineHeight: 25, fontWeight: "900", color: PALETTE.maroon, marginBottom: 4 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 56, borderTopWidth: 1, borderColor: PALETTE.goldBorder, paddingVertical: 8 },
  ta: { fontSize: 18, lineHeight: 26, fontWeight: "800", color: PALETTE.ink },
  roman: { fontSize: 14, fontWeight: "700", color: PALETTE.inkMuted },
  en: { fontSize: 14, lineHeight: 20, color: PALETTE.ink },
});
