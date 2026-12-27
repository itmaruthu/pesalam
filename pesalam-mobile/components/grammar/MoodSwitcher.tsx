import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MOODS } from "../../lib/grammar/level2";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked, TONE } from "./Bits";

/** Four buttons, one Murugan: the sentence changes its tone and its ending. */
export function MoodSwitcher() {
  const [at, setAt] = useState(0);
  const m = MOODS[at];
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>TAP A MOOD</Text>
      <View style={b.wrap}>
        {MOODS.map((x, i) => (
          <Pressable key={x.type_en} accessibilityRole="button" accessibilityState={{ selected: i === at }} accessibilityLabel={`${x.type_en}, ${x.type_ta}`}
            style={[b.option, { flexBasis: "47%", flexGrow: 1, alignItems: "center" }, i === at && { backgroundColor: TONE[x.tone].bg, borderColor: TONE[x.tone].ink }]}
            onPress={() => { playSfx("tap"); setAt(i); hear(x.examples[0].ta); }}>
            <Text style={p.choiceTitle}>{x.icon} {x.type_en}</Text>
          </Pressable>
        ))}
      </View>
      <View style={[p.card, { alignItems: "center", borderColor: TONE[m.tone].ink, minHeight: 210, justifyContent: "center" }]}>
        <ReactionPop key={at} triggerKey={at + 1}><Text style={{ fontSize: 52, lineHeight: 66 }}>{m.icon}</Text></ReactionPop>
        {m.examples.map((e, i) => (
          <Pressable key={e.ta} accessibilityRole="button" accessibilityLabel={`Hear ${e.ta}. ${e.en}`} style={{ minHeight: 48, alignItems: "center", justifyContent: "center" }} onPress={() => hear(e.ta)}>
            <Marked word={e} tone={m.tone} style={[b.center, i === 0 ? { fontSize: 26, lineHeight: 40 } : { fontSize: 17, lineHeight: 28 }]} />
            <Text style={[b.en, b.center]}>{e.en}  🔊</Text>
          </Pressable>
        ))}
      </View>
      <Text style={[p.lead, b.center, { color: TONE[m.tone].ink, fontWeight: "800" }]}>{m.type_ta}</Text>
      <Text style={[p.lead, b.center, { color: PALETTE.ink }]}>{m.rule_en}</Text>
    </View>
  );
}
