import React, { useState } from "react";
import { Pressable, Switch, Text, View } from "react-native";
import { EXCITED, raw3, TYPES } from "../../lib/grammar/level3";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked, TONE } from "./Bits";
import { Toggle } from "./Toggle";

/** Three shapes of sentence, and a switch that lets feelings move the words. */
export function SentenceTransformer() {
  const [at, setAt] = useState(0);
  const [excited, setExcited] = useState(false);
  const [order, setOrder] = useState(0);
  const t = TYPES[at], e = EXCITED[order];
  return (
    <View style={{ gap: 12 }}>
      {!excited && <>
        <Toggle at={at} onPick={(i) => { setAt(i); hear(TYPES[i].example.ta); }} options={TYPES.map((x) => ({ label: x.label, ta: x.short, tone: x.tone }))} />
        <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${t.example.ta}. ${t.example.en}`} onPress={() => hear(t.example.ta)} style={[p.card, { minHeight: 220, justifyContent: "center", gap: 8, borderColor: TONE[t.tone].ink }]}>
          <ReactionPop key={at} triggerKey={at + 1}><Text style={[b.center, { fontSize: 24, lineHeight: 34 }]}>{t.icon}</Text></ReactionPop>
          {t.example.ta.split("; ").length > 1
            ? t.example.ta.split("; ").map((line) => <View key={line} style={{ backgroundColor: TONE[t.tone].bg, borderRadius: 10, padding: 6 }}><Text style={[b.ta, b.center, { fontSize: 18, lineHeight: 28 }]}>{line}</Text></View>)
            : <Marked word={t.example} tone={t.tone} style={[b.center, { fontSize: 22, lineHeight: 34 }]} />}
          <Text style={[b.en, b.center]}>{t.example.en}  🔊</Text>
        </Pressable>
        <Text style={[p.lead, b.center, { fontWeight: "800" }]}>{t.look}</Text>
      </>}
      <View style={[p.card, { gap: 10 }, excited && { borderColor: PALETTE.gold, backgroundColor: PALETTE.ivoryMission }]}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Text style={[p.choiceTitle, { flex: 1 }]}>🎢 Excitement mode</Text>
          <Switch accessibilityLabel="Excitement mode" value={excited} onValueChange={(on) => { playSfx("tap"); setExcited(on); if (on) hear(EXCITED[order].ta); }} />
        </View>
        {excited && <>
          <ReactionPop key={order} triggerKey={order + 1}><Text style={[b.center, { fontSize: 44, lineHeight: 56 }]}>{order ? "🫢" : "🤩"}</Text></ReactionPop>
          <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${e.ta}. ${e.en}`} onPress={() => hear(e.ta)}><Marked word={e} tone="red" style={[b.center, { fontSize: 25, lineHeight: 40 }]} /><Text style={[b.en, b.center]}>{e.en}  🔊</Text></Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Move the words" style={[b.option, { alignItems: "center" }]} onPress={() => { const next = 1 - order; playSfx("tap"); setOrder(next); hear(EXCITED[next].ta); }}><Text style={p.choiceTitle}>🔀 Move the words</Text></Pressable>
          <Text style={p.tip}>{raw3.excited.rule_en}</Text>
        </>}
      </View>
    </View>
  );
}
