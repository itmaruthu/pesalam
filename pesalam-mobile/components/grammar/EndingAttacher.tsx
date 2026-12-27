import React, { useRef, useState } from "react";
import { Text, View, type ViewInstance } from "react-native";
import { ATTACH, CHIPS } from "../../lib/grammar/level2";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { BouncyButton, ReactionPop } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";
import { DragTile } from "./DragTile";

/** Drag the English word to the end of the Tamil noun. It turns into the Tamil ending. */
export function EndingAttacher({ onLock, onDone }: { onLock: (dragging: boolean) => void; onDone: () => void }) {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(false);
  const [note, setNote] = useState("");
  const slot = useRef<ViewInstance | null>(null);
  const a = ATTACH[at], chip = CHIPS.find((c) => c.en === a.chip)!, last = at === ATTACH.length - 1;

  function put(en: string) {
    if (en !== a.chip) { playSfx("wrong"); setNote(`“${en}” does not fit here. Read the English sentence again.`); return; }
    playSfx("win"); setNote(""); setDone(true); hear(a.ta);
  }
  const drop = (en: string, x: number, y: number) => slot.current?.measureInWindow((left, top, w, h) => {
    if (x >= left - 12 && x <= left + w + 12 && y >= top - 16 && y <= top + h + 16) put(en);
  });

  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>WORD {at + 1} OF {ATTACH.length}</Text>
      <Text style={[p.lead, b.center, { fontSize: 20, lineHeight: 30, fontWeight: "800" }]}>{a.say.split("___")[0]}<Text style={{ color: PALETTE.maroon }}>{done ? a.chip : "____"}</Text>{a.say.split("___")[1]}</Text>
      <View ref={slot} accessible accessibilityLabel={done ? a.ta : `${a.noun}, ${a.gloss}. The ending is missing.`} style={[p.card, { minHeight: 130, alignItems: "center", justifyContent: "center" }, done && p.mine]}>
        {done ? <ReactionPop key={at} triggerKey={1}><Marked word={a} tone="red" style={[b.center, { fontSize: 25, lineHeight: 40 }]} /></ReactionPop> : <>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Text style={[b.ta, { fontSize: 28, lineHeight: 42 }]}>{a.noun}</Text>
            <View style={{ width: 74, height: 48, borderRadius: 14, borderWidth: 2, borderStyle: "dashed", borderColor: PALETTE.maroon, backgroundColor: "#FBE6E9", alignItems: "center", justifyContent: "center" }}><Text style={b.ta}>?</Text></View>
          </View>
          <Text style={p.lead}>{a.gloss}</Text>
        </>}
      </View>
      {!done && <>
        <Text style={p.tip}>Drag the right word onto the end of the noun, or tap it.</Text>
        <View style={[b.wrap, { justifyContent: "center", zIndex: 5 }]}>
          {CHIPS.map((c) => <DragTile key={`${at}${c.en}`} label={c.en} onLock={onLock} onTap={() => put(c.en)} onDrop={(x, y) => drop(c.en, x, y)} />)}
        </View>
      </>}
      {!!note && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{note}</Text>}
      {done && <>
        <Text style={[p.lead, b.center]}>“{chip.en}” becomes <Text style={{ fontWeight: "900", color: PALETTE.maroon }}>{chip.ta}</Text>, at the end.</Text>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={() => { if (last) return onDone(); setAt(at + 1); setDone(false); }}><Text style={p.go}>{last ? "Take the quiz →" : "Next word →"}</Text></BouncyButton>
      </>}
    </View>
  );
}
