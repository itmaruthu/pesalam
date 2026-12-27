import React, { useState } from "react";
import { Text, View } from "react-native";
import { COUNTS } from "../../lib/grammar/level2";
import { p } from "../challenges/Parts";
import { ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";
import { mix, PickRounds } from "./PickRounds";

/** The noun never tells. The end of the verb does. */
export function CountDetective({ onDone }: { onDone: () => void }) {
  // The two வீடு sentences come first, then the rest in any order.
  const [rounds] = useState(() => [...COUNTS.slice(0, 2), ...mix(COUNTS.slice(2))].map((c) => ({ ...c, key: c.ta, answer: c.many ? "Many" : "One", options: ["One", "Many"], hint: `🔍 Look at the end: ${c.parts[1]}. ${c.many ? "-அன means many." : "-து means one."}` })));
  return (
    <PickRounds rounds={rounds} ask="🔍 One or many?" onDone={onDone} onRight={(c) => hear(c.ta)}
      top={(c, solved) => (
        <View style={[p.card, { alignItems: "center", minHeight: 150, justifyContent: "center" }]}>
          {solved ? <Marked word={c} tone="red" style={{ fontSize: 28, lineHeight: 44 }} /> : <Text style={[b.ta, { fontSize: 28, lineHeight: 44 }]}>{c.ta}</Text>}
          {solved ? <ReactionPop key={c.key} triggerKey={1}><Text style={{ fontSize: 40, lineHeight: 54 }}>{c.icon.repeat(c.many ? 3 : 1)}</Text></ReactionPop> : <Text style={{ fontSize: 40, lineHeight: 54 }}>❔</Text>}
        </View>
      )}
      after={(c) => <><Text style={p.lead}>{c.en}</Text><Text style={p.tip}>The verb ends in {c.parts[1]}, so it is {c.many ? "many" : "one"}.</Text></>} />
  );
}
