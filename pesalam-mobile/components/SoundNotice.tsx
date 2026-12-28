import React, { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { speakTamil, watchSound } from "../lib/api";
import * as Speech from "expo-speech";
import { setMic, soundLog } from "../lib/audio";
import { playSfx } from "../lib/sfx";
import { PALETTE } from "../lib/theme";
import { useT } from "./HomeLanguage";

/** If a voice cannot be heard, says why instead of leaving silence. */
export function SoundNotice() {
  const [problem, setProblem] = useState<string | null>(null);
  useEffect(() => watchSound(setProblem), []);
  if (!problem) return null;
  return (
    <Pressable accessibilityRole="button" accessibilityLiveRegion="polite" accessibilityLabel={`No sound. ${problem} Tap to close.`} onPress={() => setProblem(null)} style={s.notice}>
      <Text style={s.title}>🔇 No sound</Text>
      <Text style={s.text}>{problem}</Text>
    </Pressable>
  );
}

const TESTS = [
  { name: "1. Chime", run: async () => { playSfx("fanfare"); return "Chime played."; } },
  { name: "2. Phone’s voice", run: () => new Promise<string>((done) => {
    Speech.speak("One, two, three. Can you hear me?", { language: "en-IN", onStart: () => done("The phone is speaking."), onError: () => done("The phone’s voice failed.") });
    setTimeout(() => done("The phone’s voice did not start."), 4000);
  }) },
  { name: "3. Tamil voice", run: async () => {
    const r = await speakTamil("வணக்கம்! சத்தம் கேக்குதா?", { teacher: "avvai" });
    return r.engine === "silent" ? `Not working: ${r.problem ?? "no sound was played."}`
      : r.engine === "device-fallback" ? `This is the phone’s own voice. ${r.problem ?? ""}` : "The Tamil voice is playing.";
  } },
];

/** Three sounds made in three different ways, in the Me tab. Which ones are heard shows where the fault is. */
export function SoundCheck() {
  const say = useT();
  const [state, setState] = useState("");
  return (
    <View style={s.check}>
      <Text style={s.head}>🔊 {say("Sound test")}</Text>
      <View style={s.row}>
        {TESTS.map((t) => (
          <Pressable key={t.name} accessibilityRole="button" style={s.button} onPress={async () => {
            setState("Playing…");
            Speech.stop();
            await setMic(false).catch(() => {}); // Loudspeaker, even with the silent switch on.
            const result = await t.run();
            soundLog("test", t.name, result);
            setState(result);
          }}><Text style={s.buttonText}>{say(t.name)}</Text></Pressable>
        ))}
      </View>
      {!!state && <Text accessibilityLiveRegion="polite" style={s.text}>{state} {Platform.OS === "web" ? "" : "Press volume up while it plays. If all three are silent, open Control Centre and check that sound goes to the iPhone, not to Bluetooth or AirPlay."}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  notice: { position: "absolute", left: 14, right: 14, top: 52, zIndex: 50, backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.error, borderRadius: 16, padding: 12 },
  title: { fontWeight: "900", color: PALETTE.error },
  text: { color: PALETTE.ink, lineHeight: 20, marginTop: 4 },
  check: { marginTop: 14 },
  head: { fontWeight: "900", color: PALETTE.ink, fontSize: 16, textAlign: "center", marginBottom: 8 },
  row: { flexDirection: "row", gap: 6 },
  button: { flex: 1, paddingHorizontal: 4, minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: 16, borderWidth: 2, borderBottomWidth: 4, borderColor: PALETTE.goldBorder, backgroundColor: PALETTE.white },
  buttonText: { fontWeight: "900", color: PALETTE.ink, fontSize: 14, textAlign: "center" },
});
