import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { BOOKS, CHANGES, SPOTS } from "../../lib/grammar/level3";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { BouncyButton } from "../MotionPrimitives";
import { b, hear, Marked } from "./Bits";
import { mix, PickRounds } from "./PickRounds";

/** First spot what happened to the letter, then pair everyday words with their book words. */
export function WordSpotter({ onDone }: { onDone: () => void }) {
  const [part, setPart] = useState<"spot" | "match">("spot");
  const [rounds] = useState(() => mix(SPOTS).map((s) => ({ ...s, key: s.ta, answer: s.change, options: CHANGES, hint: `Compare ${s.join} with ${s.ta}, one letter at a time.` })));
  if (part === "match") return <BookMatch onDone={onDone} />;
  return (
    <PickRounds rounds={rounds} ask="What happened to the letter?" onDone={() => setPart("match")} doneLabel="Now match the words →" onRight={(s) => hear(s.ta)}
      top={(s, solved) => (
        <View style={[p.card, { alignItems: "center" }]}>
          <Text style={[b.ta, { fontSize: 22 }]}>{s.join}</Text>
          <Text style={{ fontSize: 20, lineHeight: 26 }}>⬇️</Text>
          <Marked word={solved ? { ta: s.ta, parts: s.parts } : { ta: s.ta }} tone="red" style={{ fontSize: 30, lineHeight: 46 }} />
          <Text style={p.lead}>{s.en}</Text>
        </View>
      )}
      after={(s) => <><Text style={[p.lead, b.center, { fontWeight: "800" }]}>{s.why}</Text><Text style={p.tip}>{s.name_ta}</Text></>} />
  );
}

function BookMatch({ onDone }: { onDone: () => void }) {
  const [tiles] = useState(() => mix(BOOKS.flatMap((x) => x.books)));
  const [held, setHeld] = useState("");
  const [placed, setPlaced] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const done = placed.length === tiles.length;
  function give(x: (typeof BOOKS)[number]) {
    if (!held) { setNote("Pick a book word first."); return; }
    if (!x.books.includes(held)) { playSfx("wrong"); setNote(`${held} is not a word for “${x.en}”. Try another one.`); return; }
    playSfx("win"); hear(held); setPlaced([...placed, held]); setHeld(""); setNote("");
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>📚 BOOK WORDS: PICK ONE</Text>
      <View style={[b.wrap, { minHeight: 50 }]}>
        {tiles.filter((t) => !placed.includes(t)).map((t) => (
          <Pressable key={t} accessibilityRole="button" accessibilityLabel={`Book word ${t}`} accessibilityState={{ selected: held === t }} onPress={() => { playSfx("tap"); setHeld(t); setNote(""); }} style={[b.tile, held === t && { backgroundColor: PALETTE.maroon, borderColor: PALETTE.maroonDark }]}>
            <Text style={[b.ta, { fontSize: 19, lineHeight: 30 }, held === t && { color: PALETTE.white }]}>{t}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={b.label}>🗣️ THEN TAP ITS EVERYDAY WORD</Text>
      {BOOKS.map((x) => {
        const here = x.books.filter((w) => placed.includes(w)), full = here.length === x.books.length;
        return (
          <Pressable key={x.everyday} accessibilityRole="button" accessibilityLabel={`Everyday word ${x.everyday}, ${x.en}. ${here.join(", ")}`} disabled={full} onPress={() => give(x)} style={[b.option, { flexDirection: "row", alignItems: "center", gap: 10, justifyContent: "flex-start" }, full && b.right]}>
            <Text style={{ fontSize: 28 }}>{x.icon}</Text>
            <View style={{ flex: 1 }}><Text style={b.ta}>{x.everyday}</Text><Text style={b.en}>{x.en}</Text></View>
            <View style={{ alignItems: "flex-end" }}>{x.books.map((w, i) => <Text key={w} style={[b.ta, { fontSize: 17, lineHeight: 26, color: here[i] ? PALETTE.leafDark : PALETTE.inkMuted }]}>{here[i] ?? "____"}</Text>)}</View>
          </Pressable>
        );
      })}
      {!!note && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{note}</Text>}
      {done && <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={onDone}><Text style={p.go}>Take the quiz →</Text></BouncyButton>}
    </View>
  );
}
