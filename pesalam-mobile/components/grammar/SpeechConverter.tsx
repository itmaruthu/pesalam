import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SPEECH } from "../../lib/grammar/level3";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";
import { Toggle } from "./Toggle";

/** A two-panel comic. In one the person speaks; in the other somebody tells you about it. */
export function SpeechConverter() {
  const [at, setAt] = useState(0);
  const s = SPEECH[at], direct = at === 0;
  return (
    <View style={{ gap: 12 }}>
      <Toggle at={at} onPick={(i) => { setAt(i); hear(SPEECH[i].example.ta); }} options={SPEECH.map((x, i) => ({ label: x.label, ta: ["நேர்க்கூற்று", "அயற்கூற்று"][i], tone: i ? "blue" : "red" }))} />
      <View style={{ borderWidth: 4, borderColor: PALETTE.ink, borderRadius: 8, backgroundColor: direct ? "#FFF0CC" : PALETTE.indigoBg, padding: 14, minHeight: 230, justifyContent: "flex-end", gap: 6 }}>
        <ReactionPop key={at} triggerKey={at + 1}>
          <View style={{ backgroundColor: PALETTE.white, borderWidth: 3, borderStyle: direct ? "solid" : "dashed", borderColor: PALETTE.ink, borderRadius: 24, padding: 14 }}>
            <Text style={[b.ta, b.center, { fontSize: 24, lineHeight: 38 }]}>{direct ? "நான் வருவேன்" : "தான் வருவதாக"}</Text>
            <Text style={[b.en, b.center]}>{direct ? "“I will come.”" : "that he would come"}</Text>
          </View>
        </ReactionPop>
        <Text style={{ fontSize: 22, lineHeight: 24, marginLeft: direct ? 34 : 0, textAlign: direct ? "left" : "center" }}>{direct ? "◣" : "· · ·"}</Text>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: direct ? "flex-start" : "space-around" }}>
          <View style={{ alignItems: "center" }}><Text style={{ fontSize: 54, lineHeight: 66 }}>{direct ? "👦" : "🙋"}</Text><Text style={b.en}>{direct ? "Kannan" : "someone telling you"}</Text></View>
          {!direct && <View style={{ alignItems: "center", opacity: 0.55 }}><Text style={{ fontSize: 54, lineHeight: 66 }}>👦</Text><Text style={b.en}>Kannan</Text></View>}
        </View>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${s.example.ta}. ${s.en}`} onPress={() => hear(s.example.ta)} style={[p.card, { alignItems: "center" }]}>
        <Marked word={s.example} tone={direct ? "red" : "blue"} style={[b.center, { fontSize: 21, lineHeight: 34 }]} />
        <Text style={[b.en, b.center]}>{s.en}  🔊</Text>
      </Pressable>
      <Text style={[p.lead, b.center]}>{direct ? "His exact words sit inside quotes. Then comes என்று." : "No bubble of his own, and no quotes. -ஆக carries the message."}</Text>
      <Text style={p.tip}>The same promise, two ways: நான் வருவேன் became தான் வருவதாக.</Text>
    </View>
  );
}
