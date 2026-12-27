import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { stopSpeaking } from "../../lib/api";
import { HEROES, PAIRS, VOWELS } from "../../lib/grammar/vowels";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { useT } from "../HomeLanguage";
import { Frame, p } from "../challenges/Parts";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { b, hear, TONE } from "./Bits";
import { Speak, vowelTurns } from "./Speak";
import { BEAT_TONE, HeroCard, PairCard, VowelMap } from "./VowelCards";
import { BucketSort, EarDuel, EchoMic, TailSpotter, WordBuilder } from "./VowelGames";

const GAMES = ["👂 Ear Duel", "🧱 Word Builder", "🔎 Tail Spotter", "🪣 Bucket Sort", "🎙️ Echo Check"];
/** After the map, each card is followed by its own speaking turn. */
const CARDS = PAIRS.length + 1, FIRST_GAME = 1 + CARDS * 2, REWARD = FIRST_GAME + GAMES.length;

/** Map, five twin pairs and the two heroes (each with speech practice), five games, reward. */
export function VowelPath({ run, guide, fromMap = false, exitLabel, onFinish, onExit }: {
  /** How often it was finished before: this picks the words. */ run: number; guide: boolean; /** The map was already seen, on the lesson card. */ fromMap?: boolean;
  exitLabel: string; /** The reward screen was reached. */ onFinish: () => void; onExit: (finished: boolean) => void;
}) {
  const t = useT();
  const [at, setAt] = useState(fromMap ? 1 : 0);
  const [turn, setTurn] = useState(run); // Stays the same while the games are open, even after the reward is saved.
  const [first] = useState(run === 0);
  const [lock, setLock] = useState(false);
  useEffect(() => () => void stopSpeaking(), [at]);
  const go = (to: number) => { setLock(false); setAt(to); };
  const forward = () => { if (at + 1 === REWARD) { playSfx("fanfare"); onFinish(); } go(at + 1); };
  const speaking = at > 0 && at < FIRST_GAME && at % 2 === 0, card = Math.ceil(at / 2) - 1; // 0 to 4 are pairs; 5 is the heroes.
  const vowels = card === PAIRS.length ? HEROES.map((h) => h.vowel) : card >= 0 && card < PAIRS.length ? [PAIRS[card].short, PAIRS[card].long] : [];
  const cards = at < FIRST_GAME;
  const label = at === 0 ? "Start with அ and ஆ →" : "🎙️ Now you say them →";
  return (
    <Frame key={at} title={t(speaking ? `🎙️ Say ${vowels.map((v) => v.letter).join(" and ")}` : cards ? "Vowels · Beat & Stretch" : at < REWARD ? GAMES[at - FIRST_GAME] : "12 vowels")} onExit={() => onExit(at === REWARD)} lock={lock}
      stage={<View accessible accessibilityLabel={`Step ${at + 1} of ${REWARD + 1}`} style={{ flexDirection: "row", gap: 2 }}>
        {Array.from({ length: REWARD + 1 }, (_, i) => <View key={i} style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: i <= at ? PALETTE.leafGreen : PALETTE.disabled }} />)}
      </View>}
      foot={cards && !speaking ? <View style={{ flexDirection: "row", gap: 10 }}>
        {at > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Previous card" style={[b.option, { width: 60, alignItems: "center" }]} onPress={() => go(at - 1)}><Text style={p.choiceTitle}>←</Text></Pressable>}
        <View style={{ flex: 1 }}><BouncyButton onPress={forward} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{t(label)}</Text></BouncyButton></View>
      </View> : null}>
      {at === 0 && <VowelMap guide={guide} />}
      {cards && !speaking && card >= 0 && card < PAIRS.length && <PairCard pair={PAIRS[card]} guide={guide} />}
      {speaking && <Speak turns={vowelTurns(vowels)} guide={guide} doneLabel={card < PAIRS.length - 1 ? "Next pair →" : card === PAIRS.length - 1 ? "Meet the heroes →" : `${GAMES[0]} →`} onDone={forward} onLock={setLock} />}
      {cards && !speaking && card === PAIRS.length && <HeroCard heroes={HEROES} guide={guide} />}
      {at === FIRST_GAME && <EarDuel onDone={forward} />}
      {at === FIRST_GAME + 1 && <WordBuilder run={turn} guide={guide} onDone={forward} />}
      {at === FIRST_GAME + 2 && <TailSpotter onDone={forward} />}
      {at === FIRST_GAME + 3 && <BucketSort onDone={forward} />}
      {at === FIRST_GAME + 4 && <EchoMic onDone={forward} onLock={setLock} />}
      {at === REWARD && <>
        <ConfettiBurst triggerKey={1} />
        <Text style={{ fontSize: 60, textAlign: "center" }}>🏆</Text>
        <Text style={p.big}>{t("அருமை! 12 Vowels Mastered!")}</Text>
        <Text style={[p.lead, b.center, { fontWeight: "800" }]}>{t("5 Twins + 2 Heroes = 12 Vowels")}</Text>
        <View style={[b.wrap, { justifyContent: "center" }]}>
          {VOWELS.map((x) => <Pressable key={x.letter} accessibilityRole="button" accessibilityLabel={`Hear ${x.letter}`} onPress={() => hear(x.letter)} style={[b.tile, { width: 70, alignItems: "center", paddingHorizontal: 4, backgroundColor: TONE[BEAT_TONE[x.beats]].bg, borderColor: PALETTE.leafGreen }]}><Text style={[b.ta, { fontSize: 25, lineHeight: 40, color: TONE[BEAT_TONE[x.beats]].ink }]}>{x.letter}</Text></Pressable>)}
        </View>
        <Text style={p.tip}>{t(first && turn === 0 ? "🪙 Reward saved in your bank." : "Good practice!")} {t("Play again for a new set of words.")}</Text>
        <BouncyButton onPress={() => onExit(true)} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{t(exitLabel)}</Text></BouncyButton>
        <Pressable accessibilityRole="button" style={p.link} onPress={() => { setTurn(turn + 1); go(FIRST_GAME); }}><Text style={p.linkText}>{t("🔁 Play the games again")}</Text></Pressable>
      </>}
    </Frame>
  );
}
