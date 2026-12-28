import React, { useMemo, useRef, useState } from "react";
import { Text, View, type ViewInstance } from "react-native";
import { PUZZLES, ROLES, type Role } from "../../lib/grammar/lessons";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { useT } from "../HomeLanguage";
import { BouncyButton } from "../MotionPrimitives";
import { b, hear, TONE } from "./Bits";
import { DragTile } from "./DragTile";

type Word = { ta: string; role: Role };

/** Word tiles go into Subject, Object and Predicate boxes. Drag them, or tap them in order. */
export function SentenceBuilder({ onLock, onDone }: { onLock: (dragging: boolean) => void; onDone: () => void }) {
  const t = useT();
  const [at, setAt] = useState(0);
  const [placed, setPlaced] = useState<Role[]>([]);
  const [note, setNote] = useState("");
  const boxes = useRef<Partial<Record<Role, ViewInstance | null>>>({});
  const puzzle = PUZZLES[at];
  // Never shown in the right order to begin with.
  const tiles = useMemo(() => [...puzzle.words].reverse(), [puzzle]);
  const done = placed.length === puzzle.words.length;

  function put(word: Word, role: Role) {
    if (word.role !== role) {
      playSfx("wrong");
      setNote(`${word.ta} = ${t(ROLES[word.role].en)} (${ROLES[word.role].ta}). ${t(word.role === "V" ? "It goes at the end." : word.role === "S" ? "It goes first." : "It goes in the middle.")}`);
      return;
    }
    playSfx("tap");
    setNote("");
    const all = [...placed, role];
    setPlaced(all);
    if (all.length === puzzle.words.length) { playSfx("win"); hear(puzzle.words.map((w) => w.ta).join(" ")); }
  }
  const nextRole = puzzle.words.find((w) => !placed.includes(w.role))?.role;

  /** Finds the box under the finger. */
  function drop(word: Word, x: number, y: number) {
    for (const w of puzzle.words) boxes.current[w.role]?.measureInWindow((left, top, width, height) => {
      if (x >= left - 8 && x <= left + width + 8 && y >= top - 16 && y <= top + height + 16 && !placed.includes(w.role)) put(word, w.role);
    });
  }

  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>{at + 1}/{PUZZLES.length}</Text>
      <Text style={[p.lead, { fontWeight: "900" }]}>{t(puzzle.en)}</Text>
      <Text style={p.tip}>{t("Drag each word into its box, or tap the words in Tamil order.")}</Text>
      <View style={{ flexDirection: "row", gap: 6 }}>
        {puzzle.words.map((w) => {
          const r = ROLES[w.role], full = placed.includes(w.role);
          return (
            <View key={w.role} ref={(v) => { boxes.current[w.role] = v; }} accessible accessibilityLabel={`${r.en}, ${r.ta}: ${full ? w.ta : "empty"}`}
              style={{ flex: 1, minHeight: 104, borderRadius: 16, borderWidth: 2, borderStyle: full ? "solid" : "dashed", borderColor: TONE[r.tone].ink, backgroundColor: TONE[r.tone].bg, alignItems: "center", justifyContent: "center", padding: 4 }}>
              <Text style={[b.label, { color: TONE[r.tone].ink }]}>{t(r.en)}</Text>
              <Text style={{ fontSize: 11, lineHeight: 17, color: TONE[r.tone].ink, textAlign: "center" }}>{r.ta}</Text>
              <Text numberOfLines={1} adjustsFontSizeToFit style={[b.ta, b.center, { fontSize: 15, lineHeight: 28, minHeight: 28 }]}>{full ? w.ta : " "}</Text>
            </View>
          );
        })}
      </View>
      <View style={[b.wrap, { justifyContent: "center", minHeight: 64, zIndex: 5 }]}>
        {tiles.filter((w) => !placed.includes(w.role)).map((w) => (
          <DragTile key={`${at}${w.ta}`} label={w.ta} onLock={onLock} onTap={() => nextRole && put(w, nextRole)} onDrop={(x, y) => drop(w, x, y)} />
        ))}
      </View>
      {!!note && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{note}</Text>}
      {done && <>
        <View style={[p.card, p.mine]}>
          <Text style={[b.ta, b.center]}>{puzzle.words.map((w) => w.ta).join(" ")}</Text>
          <Text style={[p.lead, b.center]}>✓ {t(puzzle.en)}</Text>
        </View>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={() => { if (at === PUZZLES.length - 1) return onDone(); setAt(at + 1); setPlaced([]); setNote(""); }}>
          <Text style={p.go}>{t(at === PUZZLES.length - 1 ? "Take the quiz" : "Next sentence")}</Text>
        </BouncyButton>
      </>}
    </View>
  );
}
