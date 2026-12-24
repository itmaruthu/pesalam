import React, { useState } from "react";
import { Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from "react-native";
import { resolvePhraseRegister, UNITS } from "../lib/lessons";
import { speakTamil } from "../lib/api";
import { localDateKey, type ProgressState } from "../lib/progress";
import { PALETTE } from "../lib/theme";
import { KiliBanner } from "./KiliBanner";

type Props = {
  progress: ProgressState;
  onCompleteMission: (note?: string) => void;
};

export function FamilyTab({ progress, onCompleteMission }: Props) {
  const [note, setNote] = useState("");
  const today = localDateKey();
  const doneToday = progress.familyMissions.completedDates.includes(today);

  // Pick the first uncompleted unit, or fallback to Call Paatti.
  const activeUnit = UNITS.find((u) => !progress.doneUnits.includes(u.id)) ?? UNITS[0];
  const cheatSheet = activeUnit.phrases.slice(0, 3);

  async function shareCheatSheet() {
    const lines = cheatSheet
      .map((p) => {
        const reg = resolvePhraseRegister(p, progress.prefs.dialect);
        return `• ${reg.ta} (${reg.roman}) — ${p.en}`;
      })
      .join("\n");
    await Share.share({
      message: `My Pesalam Tamil lines for calling family (${activeUnit.title}):\n\n${lines}`,
    });
  }

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
      <Text style={s.title}>Family Call Mission</Text>
      <Text style={s.sub}>The real test isn't inside an app — it's saying 3 lines to Paatti or Amma.</Text>

      <KiliBanner line="Keep this cheat sheet open during your Sunday call. Even one Tamil sentence counts!" />

      <View style={s.card}>
        <View style={s.headerRow}>
          <Text style={s.kicker}>This week's 3 ready lines</Text>
          <Pressable style={s.shareBtn} onPress={shareCheatSheet}>
            <Text style={s.shareText}>📤 Share</Text>
          </Pressable>
        </View>
        {cheatSheet.map((p) => {
          const reg = resolvePhraseRegister(p, progress.prefs.dialect);
          return (
            <View key={p.ta} style={s.phraseRow}>
              <View style={{ flex: 1 }}>
                <Text style={s.ta}>{reg.ta}</Text>
                {progress.prefs.showRoman && <Text style={s.roman}>{reg.roman}</Text>}
                <Text style={s.en}>{p.en}</Text>
              </View>
              <Pressable style={s.playPill} onPress={() => speakTamil(reg.ta, { slow: true })}>
                <Text style={s.playText}>🔊</Text>
              </Pressable>
            </View>
          );
        })}
      </View>

      <View style={s.missionBox}>
        <Text style={s.missionTitle}>📞 Log your real family call</Text>
        <Text style={s.body}>
          Did you try one of these lines with family today? Log a quick memory to earn +25 XP and a streak freeze.
        </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="e.g., Asked Paatti 'Saaptingala?' and she smiled!"
          placeholderTextColor={PALETTE.inkMuted}
          style={s.input}
        />
        <Pressable
          style={[s.primary, doneToday && !note.trim() && s.primaryDone]}
          onPress={() => {
            onCompleteMission(note);
            setNote("");
          }}
        >
          <Text style={s.primaryText}>
            {doneToday ? "Add another call note" : "I spoke Tamil with family today (+25 XP)"}
          </Text>
        </Pressable>
      </View>

      {progress.familyMissions.notes.length > 0 && (
        <View style={s.card}>
          <Text style={s.kicker}>Call journal ({progress.familyMissions.completedDates.length} days)</Text>
          {progress.familyMissions.notes.slice(0, 5).map((n, i) => (
            <Text key={`${n}-${i}`} style={s.journalItem}>
              🪔 {n}
            </Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 26, fontWeight: "900", color: PALETTE.maroon, marginTop: 6 },
  sub: { color: PALETTE.inkMuted, marginTop: 4, lineHeight: 20 },
  card: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 22,
    padding: 16,
    marginTop: 12,
  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  kicker: { fontSize: 12, fontWeight: "900", color: PALETTE.maroon, textTransform: "uppercase" },
  shareBtn: {
    backgroundColor: PALETTE.ivorySoft,
    borderWidth: 1.5,
    borderColor: PALETTE.gold,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  shareText: { fontWeight: "800", color: PALETTE.ink, fontSize: 13 },
  phraseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: PALETTE.ivorySoft,
  },
  ta: { fontSize: 20, fontWeight: "900", color: PALETTE.ink },
  roman: { color: PALETTE.inkMuted, fontWeight: "700" },
  en: { color: PALETTE.ink, marginTop: 2 },
  playPill: {
    backgroundColor: PALETTE.indigo,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  playText: { fontSize: 18 },
  missionBox: {
    marginTop: 14,
    backgroundColor: PALETTE.ivoryMission,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    borderRadius: 22,
    padding: 16,
  },
  missionTitle: { fontSize: 18, fontWeight: "900", color: PALETTE.maroon },
  body: { color: PALETTE.inkMuted, marginTop: 6, lineHeight: 20 },
  input: {
    backgroundColor: PALETTE.white,
    borderWidth: 2,
    borderColor: PALETTE.goldBorder,
    borderRadius: 14,
    padding: 12,
    marginTop: 12,
    color: PALETTE.ink,
  },
  primary: {
    backgroundColor: PALETTE.maroon,
    borderRadius: 16,
    padding: 15,
    alignItems: "center",
    marginTop: 12,
  },
  primaryDone: { backgroundColor: PALETTE.leafGreen },
  primaryText: { color: PALETTE.white, fontWeight: "900" },
  journalItem: { color: PALETTE.ink, marginTop: 8, lineHeight: 20, fontWeight: "600" },
});
