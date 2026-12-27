import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { p } from "../challenges/Parts";
import { BouncyButton } from "../MotionPrimitives";
import { useT } from "../HomeLanguage";
import { b } from "./Bits";

export type Round = { key: string; answer: string; options: string[]; hint: string };

/** Rounds of “pick one”. A wrong pick gives a hint and another go; a star needs the first try. */
export function PickRounds<T extends Round>({ rounds, ask, top, after, ready = () => true, stack = false, half = false, again = false, doneLabel = "Take the quiz →", onRight, onWrong, onDone }: {
  rounds: T[]; ask: string | ((round: T) => string); top: (round: T, solved: boolean) => React.ReactNode; after: (round: T) => React.ReactNode;
  /** The options wait until this is true. */ ready?: (round: T) => boolean; /** One option per line, for long words. */ stack?: boolean; /** Two options on each line. */ half?: boolean; /** A wrong option can be picked again, for when only two are offered. */ again?: boolean; doneLabel?: string; onRight: (round: T) => void; onWrong?: (round: T) => void; onDone: () => void;
}) {
  const t = useT();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [stars, setStars] = useState(0);
  const r = rounds[at], last = at === rounds.length - 1;
  return (
    <View style={{ gap: 12 }}>
      <Text style={b.label}>{t(`ROUND ${at + 1} OF ${rounds.length}  ·  ⭐ ${stars}`)}</Text>
      {top(r, solved)}
      {ready(r) && <>
        {!solved && <Text style={[p.lead, b.center]}>{t(typeof ask === "string" ? ask : ask(r))}</Text>}
        <View style={b.wrap}>
          {r.options.map((o) => {
            const right = solved && o === r.answer, bad = again ? !solved && wrong[wrong.length - 1] === o : wrong.includes(o);
            return (
              <Pressable key={o} accessibilityRole="button" accessibilityLabel={`Pick ${o}`} disabled={solved || (bad && !again)} style={[b.option, { flexBasis: stack ? "100%" : half ? "45%" : "30%", flexGrow: 1, alignItems: "center" }, right && b.right, bad && b.wrong]}
                onPress={() => {
                  if (o !== r.answer) { playSfx("wrong"); setWrong([...wrong, o]); onWrong?.(r); return; }
                  playSfx("win"); setSolved(true); if (!wrong.length) setStars(stars + 1); onRight(r);
                }}>
                <Text style={[b.ta, b.center, [...o].length <= 2 ? { fontSize: 38, lineHeight: 58 } : { fontSize: 19, lineHeight: 30 }]}>{right ? "✓ " : bad ? "✕ " : ""}{t(o)}</Text>
              </Pressable>
            );
          })}
        </View>
      </>}
      {!solved && wrong.length > 0 && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { color: PALETTE.maroon }]}>{t(r.hint)}</Text>}
      {solved && <>
        <View accessibilityLiveRegion="polite" style={[p.card, p.mine, { alignItems: "center" }]}>{after(r)}</View>
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={() => { if (last) return onDone(); setAt(at + 1); setWrong([]); setSolved(false); }}>
          <Text style={p.go}>{t(last ? doneLabel : "Next round →")}</Text>
        </BouncyButton>
      </>}
    </View>
  );
}

export function mix<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
