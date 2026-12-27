import React, { useState } from "react";
import { Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from "react-native";
import { resolvePhraseRegister, UNITS } from "../lib/lessons";
import { speakTamil } from "../lib/api";
import { localDateKey, type ProgressState } from "../lib/progress";
import { useSound } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";
import { KiliBanner } from "./KiliBanner";
import { BouncyButton, ConfettiBurst } from "./MotionPrimitives";

type Props = {
  progress: ProgressState;
  onCompleteMission: (note?: string) => void;
};

export function FamilyTab({ progress, onCompleteMission }: Props) {
  const sound = useSound();
  const [note, setNote] = useState("");
  const [usedLines, setUsedLines] = useState<string[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);
  const today = localDateKey();
  const doneToday = progress.familyMissions.completedDates.includes(today);

  const activeUnit = UNITS.find((u) => !progress.doneUnits.includes(u.id)) ?? UNITS[0];
  const cheatSheet = activeUnit.phrases.slice(0, 3);

  function toggleUsed(ta: string) {
    setUsedLines((prev) => (prev.includes(ta) ? prev.filter((x) => x !== ta) : [...prev, ta]));
  }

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
    <ScrollView contentContainerStyle={{ paddingBottom: 115 }}>
      <ConfettiBurst triggerKey={confettiKey} />

      <Text style={s.title}>Family Call Mission 📞</Text>
      <Text style={s.sub}>The real scoreboard is Paatti’s smile—pick 1 line and use it on a call!</Text>

      <KiliBanner
        mood={usedLines.length > 0 || doneToday ? "proud" : "happy"}
        line={
          usedLines.length === 3
            ? "All 3 lines used?! Legendary grandchild energy! 🏆"
            : "Tap a line to tick it off during your call, or hit 🔊 for a quick reminder!"
        }
      />

      <View style={s.card}>
        <View style={s.headerRow}>
          <Text style={s.kicker}>This week's 3 ready lines</Text>
          <Pressable style={s.shareBtn} onPress={shareCheatSheet}>
            <Text style={s.shareText}>📤 Share</Text>
          </Pressable>
        </View>
        {cheatSheet.map((p) => {
          const reg = resolvePhraseRegister(p, progress.prefs.dialect);
          const ticked = usedLines.includes(p.ta);
          return (
            <Pressable
              key={p.ta}
              onPress={() => toggleUsed(p.ta)}
              style={[s.phraseRow, ticked && s.phraseRowDone]}
            >
              <View style={[s.checkBox, ticked && s.checkBoxDone]}>
                <Text style={s.checkText}>{ticked ? "✓" : ""}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.ta}>{reg.ta}</Text>
                {progress.prefs.showRoman && <Text style={s.roman}>{sound(reg.ta, reg.roman)}</Text>}
                <Text style={s.en}>{p.en}</Text>
              </View>
              <Pressable style={s.playPill} onPress={() => speakTamil(reg.ta, { slow: true })}>
                <Text style={s.playText}>🔊</Text>
              </Pressable>
            </Pressable>
          );
        })}
      </View>

      <View style={s.missionBox}>
        <Text style={s.missionTitle}>📞 Log your real family call</Text>
        <Text style={s.body}>
          Spoke even one Tamil phrase with family today? Log it to earn +25 XP and a streak freeze ❄️
        </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="e.g., Asked Paatti 'Saaptingala?' and she laughed!"
          placeholderTextColor={PALETTE.inkMuted}
          style={s.input}
        />
        <View style={{ marginTop: 12 }}>
          <BouncyButton
            onPress={() => {
              onCompleteMission(note);
              setNote("");
              setConfettiKey((k) => k + 1);
            }}
            color={doneToday ? PALETTE.leafGreen : PALETTE.maroon}
            lipColor={doneToday ? PALETTE.leafDark : PALETTE.maroonDark}
          >
            <Text style={s.primaryText}>
              {doneToday ? "Add another call memory ✨" : "I spoke Tamil with family today (+25 XP) 🎉"}
            </Text>
          </BouncyButton>
        </View>
      </View>

      {progress.familyMissions.notes.length > 0 && (
        <View style={s.card}>
          <Text style={s.kicker}>
            Call journal ({progress.familyMissions.completedDates.length} days)
          </Text>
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
    borderBottomWidth: 5,
    borderColor: PALETTE.goldBorder,
    borderRadius: 24,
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
    padding: 10,
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: PALETTE.ivory,
    borderWidth: 1.5,
    borderColor: PALETTE.goldBorder,
  },
  phraseRowDone: { backgroundColor: PALETTE.leafBg, borderColor: PALETTE.leafGreen },
  checkBox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: PALETTE.bronze,
    backgroundColor: PALETTE.white,
    alignItems: "center",
    justifyContent: "center",
  },
  checkBoxDone: { backgroundColor: PALETTE.leafGreen, borderColor: PALETTE.leafGreen },
  checkText: { color: PALETTE.white, fontWeight: "900" },
  ta: { fontSize: 19, fontWeight: "900", color: PALETTE.ink },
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
    borderBottomWidth: 5,
    borderColor: PALETTE.gold,
    borderRadius: 24,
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
  primaryText: { color: PALETTE.white, fontWeight: "900" },
  journalItem: { color: PALETTE.ink, marginTop: 8, lineHeight: 20, fontWeight: "600" },
});
