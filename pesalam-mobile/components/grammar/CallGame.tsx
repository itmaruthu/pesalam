import React, { useState } from "react";
import { Text, View } from "react-native";
import { CALLS } from "../../lib/grammar/level2";
import { p } from "../challenges/Parts";
import { FloatingBob, ReactionPop } from "../MotionPrimitives";
import { b, hear } from "./Bits";
import { mix, PickRounds } from "./PickRounds";

/** They have their back turned. Use the right calling word and they answer. */
export function CallGame({ onDone }: { onDone: () => void }) {
  const [rounds] = useState(() => CALLS.map((c) => ({ ...c, key: c.base, answer: c.vocative, options: mix([c.vocative, ...c.wrong]), hint: c.base === c.vocative ? "This one is a trick. Does it need to change at all?" : `Clue: ${c.change_en.toLowerCase()}.` })));
  return (
    <PickRounds rounds={rounds} ask="Call out! Which word do you use?" onDone={onDone} onRight={(c) => hear(`${c.answer}!`)}
      top={(c, solved) => (
        <View style={[p.card, { alignItems: "center" }]}>
          <FloatingBob><Text style={{ fontSize: 64, lineHeight: 80, opacity: solved ? 1 : 0.55 }}>{c.face}</Text></FloatingBob>
          <Text style={{ fontSize: 24, lineHeight: 32, minHeight: 32 }}>{solved ? "👋😀" : "💤"}</Text>
          <Text style={[b.ta, { fontSize: 28, lineHeight: 42 }]}>{c.base}</Text>
          <Text style={p.lead}>{c.en}</Text>
        </View>
      )}
      after={(c) => <>
        <ReactionPop key={c.key} triggerKey={1}><Text style={[b.ta, { fontSize: 26, lineHeight: 40 }]}>📣 {c.answer}!</Text></ReactionPop>
        <Text style={p.lead}>{c.base} → {c.answer}</Text>
        <Text style={p.tip}>{c.change_en}</Text>
      </>} />
  );
}
