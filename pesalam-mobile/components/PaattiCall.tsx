import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useT } from "./HomeLanguage";
import { PALETTE } from "../lib/theme";
import { BouncyButton } from "./MotionPrimitives";

// Everyday spoken Tamil, the way a grandmother talks on the phone: dropped endings, pet names, small talk.
const ASKS: [string, string][] = [
  ["ஹலோ கண்ணு! பாட்டி பேசுறேன். சாப்டியா? சரி, இத தமிழ்ல எப்படி சொல்லுவ?", "Hello dear! It’s Grandma. Have you eaten? Now, how would you say this in Tamil?"],
  ["அட, போன எடுத்துட்டியா! நல்லா இருக்கியா செல்லம்? எங்க, இத தமிழ்ல சொல்லு, கேப்போம்!", "Oh, you picked up! Are you well, sweetheart? Come on, say this in Tamil, let me hear!"],
  ["கண்ணு, உன் குரல கேக்கணும்னு தான் போன் பண்ணேன். இத எப்படி சொல்லுவ, சொல்லு!", "Dear, I called just to hear your voice. How would you say this? Tell me!"],
  ["என்ன செல்லம், பாட்டிய மறந்துட்டியா? சும்மா சொன்னேன்! இத தமிழ்ல சொல்லு பாப்போம்.", "Forgotten your Grandma, sweetheart? Only joking! Let’s hear this in Tamil."],
];
const PRAISE = [
  "அடடே! ரொம்ப நல்லா சொன்ன கண்ணு!",
  "ஆஹா! என் செல்லம் எவ்ளோ அழகா தமிழ் பேசுது!",
  "சபாஷ்! நீ ஊருக்கு வா, பாட்டி உனக்கு முறுக்கு சுட்டு தரேன்!",
];
const RETRY = ["பரவால்ல கண்ணு, மெதுவா இன்னொரு தடவ சொல்லு.", "கொஞ்சம் சரியா கேக்கல செல்லம். திரும்ப சொல்லு?"];

type Say = (text: string, emotion: string) => void;
export const paattiPraises = (turn: number, say: Say) => say(PRAISE[turn % PRAISE.length], "happy");
export const paattiEncourages = (turn: number, say: Say) => say(RETRY[turn % RETRY.length], "encourage");

/** End-of-lesson call: Paatti gives the meaning, the learner says the Tamil from memory. */
export function PaattiCall({ meaning, turn, answered, onAnswer, say }: {
  meaning: string;
  turn: number;
  answered: boolean;
  onAnswer: () => void;
  say: Say;
}) {
  const [ask, english] = ASKS[turn % ASKS.length];
  const t = useT();
  const [busy, setBusy] = useState(false);
  return (
    <View style={s.stage}>
      <Text style={s.name}>{t(answered ? "Paatti · on the call" : "Paatti is calling…")}</Text>
      {answered ? (
        <View style={s.bubble}>
          <Text style={s.ask}>{ask}</Text>
          <Text style={s.english}>{t(english)}</Text>
          <Text style={s.meaning}>{t(`How do you say “${meaning}”?`)}</Text>
        </View>
      ) : (
        <BouncyButton
          disabled={busy}
          onPress={() => {
            setBusy(true);
            onAnswer();
            say(ask, "model");
          }}
          color={PALETTE.leafGreen}
          lipColor={PALETTE.leafDark}
          style={{ paddingHorizontal: 28 }}
        >
          <Text style={s.answer}>{t("📞 Answer")}</Text>
        </BouncyButton>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  stage: { alignItems: "center", gap: 10, marginTop: 14 },
  name: { fontSize: 20, fontWeight: "900", color: PALETTE.maroon },
  answer: { color: PALETTE.white, fontWeight: "900", fontSize: 17 },
  bubble: { width: "100%", backgroundColor: PALETTE.ivorySoft, borderWidth: 2, borderColor: PALETTE.goldBorder, borderRadius: 20, padding: 14 },
  ask: { fontSize: 18, fontWeight: "800", color: PALETTE.ink },
  english: { fontSize: 13, color: PALETTE.inkMuted, marginTop: 4 },
  meaning: { fontSize: 18, fontWeight: "900", color: PALETTE.maroon, marginTop: 6 },
});
