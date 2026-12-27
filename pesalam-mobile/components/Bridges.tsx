import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { speakTamil, stopSpeaking } from "../lib/api";
import type { Card, Home } from "../lib/home";
import { playSfx } from "../lib/sfx";
import { PALETTE } from "../lib/theme";
import { Frame, p } from "./challenges/Parts";
import { b } from "./grammar/Bits";
import { Speak } from "./grammar/Speak";
import { KiliSays, useSound } from "./HomeLanguage";
import { BouncyButton, ConfettiBurst } from "./MotionPrimitives";

const hear = (ta: string) => void speakTamil(ta, { teacher: "friend", slow: true }).catch(() => {});
const TAMIL = /[\u0B80-\u0BFF]/u;
/** A word ending is one word with its noun, so it is said and joined as one. */
const joined = (card: Card) => (card.joined ? "" : " ");
const fill = (text: string, ...parts: (string | number)[]) => text.replace(/\{(\d)\}/g, (_, n: string) => String(parts[+n]));

/** Tamil from the learner’s own language: four things already known, four to watch, then three sentences to say. */
export function Bridges({ home, guide, first, onFinish, onExit }: { home: Home; guide: boolean; first: boolean; onFinish: () => void; onExit: () => void }) {
  const { cards: CARDS, say: SAY, ui } = home;
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [lock, setLock] = useState(false);
  const [fresh] = useState(first);
  const sound = useSound();
  useEffect(() => () => void stopSpeaking(), [at]);
  const card = CARDS[at] as Card | undefined, speaking = at === CARDS.length, done = at > CARDS.length;
  const bridge = card?.kind === "bridge", tone = bridge ? PALETTE.leafGreen : PALETTE.coral;
  const forward = () => { setWrong([]); setSolved(false); setLock(false); if (at === CARDS.length) { playSfx("fanfare"); onFinish(); } setAt(at + 1); };

  return (
    <Frame key={at} title={done ? ui.bravo : speaking ? `🎙️ ${ui.speak}` : bridge ? `🌉 ${ui.known}` : `⚠️ ${ui.careful}`} onExit={onExit} lock={lock}
      stage={<View accessible accessibilityLabel={fill(ui.step, CARDS.length + 2, at + 1)} style={{ flexDirection: "row", gap: 3 }}>
        {Array.from({ length: CARDS.length + 2 }, (_, i) => <View key={i} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: i <= at ? PALETTE.leafGreen : PALETTE.disabled }} />)}
      </View>}
      foot={card && solved ? <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={forward}><Text style={p.go}>{ui.next}</Text></BouncyButton> : null}>
      {card && <>
        <Text style={{ fontSize: 54, lineHeight: 72, textAlign: "center" }}>{card.icon}</Text>
        <Text style={[p.big, { lineHeight: 40 }]}>{card.title}</Text>
        <Text style={[p.lead, { lineHeight: 28 }]}>{card.tell}</Text>
        <KiliSays text={card.tell} />
        {card.rows.map((row) => {
          const ta = row.map(([x]) => x).join(joined(card));
          return (
            <Pressable key={ta} accessibilityRole="button" accessibilityLabel={`${fill(ui.listen, ta)} ${row.map(([, hi]) => hi).join(" ")}`} onPress={() => hear(ta)}
              style={[p.card, { flexDirection: "row", alignItems: "center", gap: joined(card) ? 8 : 0, borderColor: tone }]}>
              <Text style={{ fontSize: 20, marginRight: 8 }}>🔊</Text>
              {row.map(([x, hi]) => (
                <View key={x} style={{ flexGrow: 1, flexShrink: 1, alignItems: "center", gap: 2 }}>
                  <Text style={[b.ta, b.center]}>{x}</Text>
                  {guide && <Text style={[p.roman, b.center]}>{sound(x)}</Text>}
                  <Text style={{ color: PALETTE.inkMuted }}>↕</Text>
                  <Text style={[p.lead, b.center, { fontWeight: "800" }]}>{hi}</Text>
                </View>
              ))}
            </Pressable>
          );
        })}
        <View style={[b.rule, { marginTop: 6 }]}>
          <Text style={[b.ruleText, { lineHeight: 27 }]}>{card.ask}</Text>
          {TAMIL.test(card.show) && <Text style={[b.ta, b.center]}>{solved && card.show.includes("___") ? card.show.replace("___", card.answer) : card.show}</Text>}
        </View>
        <View style={b.wrap}>
          {card.options.map((o) => {
            const right = solved && o === card.answer, bad = wrong.includes(o);
            return (
              <Pressable key={o} accessibilityRole="button" accessibilityLabel={fill(ui.pick, o)} disabled={solved || bad} style={[b.option, { flexBasis: "30%", flexGrow: 1, alignItems: "center" }, right && b.right, bad && b.wrong]}
                onPress={() => {
                  const tamil = TAMIL.test(o);
                  if (o !== card.answer) { playSfx("wrong"); setWrong([...wrong, o]); if (tamil) hear(o); return; }
                  playSfx("win"); setSolved(true);
                  hear(card.show.includes("___") ? card.show.replace("___", o) : tamil ? o : card.show);
                }}>
                <Text style={[b.ta, b.center]}>{right ? "✓ " : bad ? "✕ " : ""}{o}</Text>
                {guide && TAMIL.test(o) && <Text style={[b.say, b.center]}>{sound(o)}</Text>}
              </Pressable>
            );
          })}
        </View>
        {(solved || wrong.length > 0) && <Text accessibilityLiveRegion="polite" style={[p.lead, b.center, { lineHeight: 28, fontWeight: "700", color: solved ? PALETTE.leafDark : PALETTE.maroon }]}>{solved ? card.why : ui.notYet}</Text>}
      </>}
      {speaking && <Speak turns={SAY.map((x) => ({ kind: "line", ...x }))} guide={guide} doneLabel={ui.finish} onDone={forward} onLock={setLock} />}
      {done && <>
        <ConfettiBurst triggerKey={1} />
        <Text style={{ fontSize: 60, lineHeight: 80, textAlign: "center" }}>🌉</Text>
        <Text style={[p.big, { lineHeight: 40 }]}>{ui.joined}</Text>
        <Text style={[p.lead, b.center, { lineHeight: 28 }]}>{ui.recap}</Text>
        <View style={b.wrap}>{CARDS.map((x) => <View key={x.id} style={[b.tile, { borderColor: x.kind === "bridge" ? PALETTE.leafGreen : PALETTE.coral }]}><Text style={[b.en, { lineHeight: 24 }]}>{x.icon} {x.title}</Text></View>)}</View>
        {fresh && <Text style={p.tip}>🪙 {ui.reward}</Text>}
        <BouncyButton color={PALETTE.maroon} lipColor={PALETTE.maroonDark} onPress={onExit}><Text style={p.go}>{ui.back}</Text></BouncyButton>
      </>}
    </Frame>
  );
}
