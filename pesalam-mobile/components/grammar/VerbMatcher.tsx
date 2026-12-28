import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SUBJECTS } from "../../lib/grammar/lessons";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { useT } from "../HomeLanguage";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";

/** Pick a subject and watch the verb ending change to match it. */
export function VerbMatcher() {
  const t = useT();
  const [at, setAt] = useState(0);
  const x = SUBJECTS[at];
  return (
    <View style={{ gap: 10 }}>
      <Text style={b.label}>1. {t("Pick a subject")}</Text>
      <View style={b.wrap}>
        {SUBJECTS.map((s, i) => (
          <Pressable key={s.ta} accessibilityRole="button" accessibilityState={{ selected: i === at }} accessibilityLabel={`${s.ta}, ${s.gloss}`} style={[b.tile, i === at && { backgroundColor: PALETTE.maroon, borderColor: PALETTE.maroonDark }]}
            onPress={() => { playSfx("tap"); setAt(i); hear(s.sentence); }}>
            <Text style={[b.ta, { fontSize: 19, lineHeight: 28 }, i === at && { color: PALETTE.white }]}>{s.ta}</Text>
            <Text style={[b.en, { fontSize: 12, lineHeight: 16 }, i === at && { color: PALETTE.white }]}>{t(s.gloss)}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={b.label}>2. {t("See the sentence")}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${x.sentence}. ${x.en}`} onPress={() => hear(x.sentence)} style={[p.card, { alignItems: "center", borderColor: PALETTE.gold }]}>
        <ReactionPop triggerKey={at + 1}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            <Text style={[b.ta, { fontSize: 28, lineHeight: 42 }]}>{x.ta}</Text>
            <Marked word={x.verb} tone="red" style={{ fontSize: 28, lineHeight: 42 }} />
          </View>
        </ReactionPop>
        <Text style={p.lead}>{t(x.en)}  🔊</Text>
        <Text style={p.tip}>{t(x.category)}</Text>
      </Pressable>
      <Text style={b.label}>3. {t("The matching ending")}</Text>
      <View style={b.wrap}>
        {SUBJECTS.map((s, i) => (
          <View key={s.ending} accessible accessibilityLabel={`${s.ending}${i === at ? ", matches" : ""}`} style={[b.tile, { minHeight: 44, borderBottomWidth: 2 }, i === at ? { backgroundColor: "#FBE6E9", borderColor: PALETTE.maroon } : { opacity: 0.55 }]}>
            <Text style={[b.ta, { fontSize: 18, lineHeight: 28 }, i === at && { color: PALETTE.maroon }]}>{s.ending}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
