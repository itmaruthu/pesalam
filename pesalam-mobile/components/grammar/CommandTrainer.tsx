import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { COMMANDS } from "../../lib/grammar/level2";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked, TONE } from "./Bits";

/** Four ways to tell someone to do something, one toggle apart. */
export function CommandTrainer() {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState(COMMANDS[0].start);
  const c = COMMANDS[at], word = c.examples[pick], tone = TONE[c.tone];
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>1. WHO ARE YOU TALKING TO?</Text>
      <View style={b.wrap}>
        {COMMANDS.map((x, i) => (
          <Pressable key={x.label} accessibilityRole="button" accessibilityState={{ selected: i === at }} accessibilityLabel={`${x.label}. ${x.who}`}
            style={[b.option, { flexBasis: "47%", flexGrow: 1, alignItems: "center" }, i === at && { backgroundColor: TONE[x.tone].bg, borderColor: TONE[x.tone].ink }]}
            onPress={() => { playSfx("tap"); setAt(i); setPick(x.start); hear(x.examples[x.start].ta); }}>
            <Text style={p.choiceTitle}>{x.icon} {x.label}</Text>
            <Text style={[b.ta, { fontSize: 17, lineHeight: 27, color: TONE[x.tone].ink }]}>{x.examples[x.start].ta}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${word.ta}. ${word.en}`} style={[p.card, { alignItems: "center", borderColor: tone.ink }]} onPress={() => hear(word.ta)}>
        <ReactionPop key={word.ta} triggerKey={1}><Marked word={word} tone={c.tone} style={{ fontSize: 34, lineHeight: 52 }} /></ReactionPop>
        <Text style={p.lead}>{word.en}  🔊</Text>
        <Text style={[b.en, b.center, { color: tone.ink, fontWeight: "800" }]}>{c.who}. {c.rule_en}</Text>
      </Pressable>
      <Text style={b.label}>2. TRY MORE WORDS</Text>
      <View style={b.wrap}>
        {c.examples.map((e, i) => (
          <Pressable key={e.ta} accessibilityRole="button" accessibilityState={{ selected: i === pick }} accessibilityLabel={`${e.ta}, ${e.en}`} style={[b.tile, i === pick && { backgroundColor: PALETTE.maroon, borderColor: PALETTE.maroonDark }]}
            onPress={() => { playSfx("tap"); setPick(i); hear(e.ta); }}>
            <Text style={[b.ta, { fontSize: 18, lineHeight: 28 }, i === pick && { color: PALETTE.white }]}>{e.ta}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
