import React, { useRef, useState } from "react";
import { Text, View, type ViewInstance } from "react-native";
import { CHAIN, CHAIN_SENTENCE } from "../../lib/grammar/level3";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { BouncyButton } from "../MotionPrimitives";
import { b, hear } from "./Bits";
import { DragTile } from "./DragTile";
import { mix } from "./PickRounds";

/** Raman's morning as a timeline. Every step waits for the next, until the last verb closes the sentence. */
export function ChainBuilder({ onLock, onDone }: { onLock: (dragging: boolean) => void; onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [note, setNote] = useState("");
  const [tiles] = useState(() => mix(CHAIN));
  const slots = useRef<(ViewInstance | null)[]>([]);
  const done = count === CHAIN.length;

  function put(ta: string) {
    const next = CHAIN[count];
    if (ta !== next.ta) {
      const step = CHAIN.find((c) => c.ta === ta)!;
      playSfx("wrong");
      setNote(step === CHAIN[CHAIN.length - 1] ? "போனான் is a complete verb. It closes the sentence, so it goes last." : `Look at the picture ${next.icon}. ${step.verb} means “${step.en}”.`);
      return;
    }
    setNote(""); setCount(count + 1);
    if (count + 1 === CHAIN.length) { playSfx("win"); hear(CHAIN_SENTENCE.ta); } else { playSfx("tap"); hear(ta); }
  }
  /** Any empty place on the timeline will do; the order is still checked. */
  const drop = (ta: string, x: number, y: number) => {
    const spot = slots.current[count];
    spot?.measureInWindow((left, top, w, h) => { if (x >= left - 10 && x <= left + w + 10 && y >= top - 14 && y <= top + h + 14) put(ta); });
  };

  return (
    <View style={{ gap: 10 }}>
      <Text style={p.lead}>Put Raman’s morning in order. Drag each word to the open place, or tap it.</Text>
      <View style={{ gap: 5 }}>
        {CHAIN.map((c, i) => {
          const full = i < count, last = i === CHAIN.length - 1, open = i === count;
          const ink = last ? PALETTE.maroon : PALETTE.leafDark;
          return (
            <View key={c.ta} ref={(v) => { slots.current[i] = v; }} accessible accessibilityLabel={`Step ${i + 1}: ${full ? `${c.ta}, ${c.en}` : open ? "open" : "empty"}`}
              style={{ flexDirection: "row", alignItems: "center", gap: 10, minHeight: 48, borderRadius: 14, borderWidth: 2, borderStyle: full ? "solid" : "dashed", borderColor: full ? ink : open ? PALETTE.gold : PALETTE.goldBorder, backgroundColor: full ? (last ? "#FBE6E9" : PALETTE.leafBg) : open ? PALETTE.ivoryMission : PALETTE.white, paddingHorizontal: 10 }}>
              <Text style={{ fontSize: 24, opacity: full || open ? 1 : 0.4 }}>{c.icon}</Text>
              <View style={{ flex: 1 }}>
                {full && <><Text style={[b.ta, { fontSize: 17, lineHeight: 26, color: ink }]}>{c.ta}</Text><Text style={[b.en, { fontSize: 12, lineHeight: 16 }]}>{c.en}</Text></>}
              </View>
              {full && <Text style={{ fontWeight: "900", color: ink }}>{last ? "⏹ the end" : "and then… →"}</Text>}
            </View>
          );
        })}
      </View>
      {!!note && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{note}</Text>}
      {!done && <View style={[b.wrap, { justifyContent: "center", zIndex: 5 }]}>
        {tiles.filter((t) => CHAIN.indexOf(t) >= count).map((t) => <DragTile key={t.ta} label={t.ta} onLock={onLock} onTap={() => put(t.ta)} onDrop={(x, y) => drop(t.ta, x, y)} />)}
      </View>}
      {done && <>
        <View style={[p.card, p.mine]}>
          <Text style={p.lead}>Five verbs only say “and then…”. Only <Text style={{ fontWeight: "900", color: PALETTE.maroon }}>போனான்</Text> is complete. Its ending tells you it was Raman, and that it already happened.</Text>
        </View>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={onDone}><Text style={p.go}>Take the quiz →</Text></BouncyButton>
      </>}
    </View>
  );
}
