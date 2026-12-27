import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, Pressable, Text, View } from "react-native";
import { stopSpeaking } from "../../lib/api";
import { HEROES, PAIRS, VOWEL_RULE, type Hero, type Pair, type Vowel, type VowelWord } from "../../lib/grammar/vowels";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { VOWEL_NOTES } from "../../lib/bridges";
import { KiliSays, useHome, useSound, useT } from "../HomeLanguage";
import { p } from "../challenges/Parts";
import { WordPicture } from "./WordPicture";
import { b, hear, hearInTurn, Marked, RuleBox, TONE } from "./Bits";

export const BEAT_TONE = { 1: "red", 2: "blue" } as const;
const HOLD_MS = 800; // As long as the two-beat clips.

/** One dot is one beat. */
export function Beats({ count, color }: { count: 1 | 2; color: string }) {
  return <View style={{ flexDirection: "row", gap: 4, height: 10, alignItems: "center" }}>{Array.from({ length: count }, (_, i) => <View key={i} style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />)}</View>;
}

/** The whole idea on one screen: five pairs and two heroes. */
export function VowelMap({ guide }: { guide: boolean }) {
  const t = useT(), sound = useSound();
  const chip = (x: Vowel) => {
    const tone = TONE[BEAT_TONE[x.beats]];
    return (
      <Pressable key={x.letter} accessibilityRole="button" accessibilityLabel={`Hear ${x.letter}, ${x.beats === 1 ? "short, 1 beat" : "long, 2 beats"}`} onPress={() => hear(x.letter)}
        style={[b.tile, { flex: x.beats, minHeight: 52, paddingVertical: 2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, backgroundColor: tone.bg, borderColor: tone.ink }]}>
        <Text style={[b.ta, { fontSize: 25, lineHeight: 40, color: tone.ink }]}>{x.letter}</Text>
        {guide && <Text style={b.say}>{sound(x.letter)}</Text>}
        <Beats count={x.beats} color={tone.ink} />
      </Pressable>
    );
  };
  return (
    <>
      <View><Text style={p.big}>{t("Beat & Stretch")}</Text><Text style={[p.lead, b.center, { fontWeight: "800" }]}>{t("உயிரெழுத்துகள் · 12 vowels")}</Text></View>
      <RuleBox>{t(VOWEL_RULE)}</RuleBox>
      <View style={{ flexDirection: "row", gap: 28, paddingHorizontal: 4 }}>
        <Text style={[b.en, { flex: 1, fontWeight: "900", color: TONE.red.ink }]}>{t("குறில் · Tap")}</Text>
        <Text style={[b.en, { flex: 2, fontWeight: "900", color: TONE.blue.ink }]}>{t("நெடில் · Press and hold")}</Text>
      </View>
      {PAIRS.map((x) => <View key={x.short.letter} style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>{chip(x.short)}<Text style={{ width: 16, textAlign: "center", color: PALETTE.inkMuted }}>↔</Text>{chip(x.long)}</View>)}
      <Text style={[b.en, b.center, { fontWeight: "900", color: TONE.blue.ink }]}>{t("🦸 Two solo heroes: no short twin")}</Text>
      <View style={{ flexDirection: "row", gap: 10 }}>{HEROES.map((h) => chip(h.vowel))}</View>
    </>
  );
}

/** A big key. Short vowels answer a tap. Long ones must be held while the bar fills. */
function VowelKey({ vowel, guide, onBeat }: { vowel: Vowel; guide: boolean; onBeat: (full: boolean) => void }) {
  const t = useT(), sound = useSound();
  const tone = TONE[BEAT_TONE[vowel.beats]], long = vowel.beats === 2;
  const fill = useRef(new Animated.Value(0)).current;
  const [done, setDone] = useState(false);
  const down = useRef(false);
  useEffect(() => () => fill.stopAnimation(), []);
  function start() {
    down.current = true;
    hear(vowel.letter);
    fill.setValue(0);
    Animated.timing(fill, { toValue: 1, duration: long ? HOLD_MS : HOLD_MS / 2, easing: Easing.linear, useNativeDriver: false }).start(({ finished }) => {
      if (!finished) return;
      down.current = false;
      setDone(true); onBeat(true);
    });
  }
  function end() {
    if (!long || !down.current) return;
    down.current = false;
    fill.stopAnimation(); fill.setValue(0);
    void stopSpeaking();
    onBeat(false);
  }
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${vowel.letter}. ${long ? "Press and hold for 2 beats" : "Tap for 1 beat"}`} onPressIn={start} onPressOut={end}
      style={[{ flex: 1, minHeight: 150, borderRadius: 24, borderWidth: 3, borderBottomWidth: 7, borderColor: done ? PALETTE.leafGreen : tone.ink, backgroundColor: tone.bg, alignItems: "center", justifyContent: "center", padding: 10, gap: 4 }, Platform.OS === "web" && ({ userSelect: "none", WebkitTouchCallout: "none", touchAction: "pan-y" } as object)]}>
      <Text selectable={false} style={{ fontSize: 58, lineHeight: 82, fontWeight: "900", color: tone.ink }}>{vowel.letter}</Text>
      {guide && <Text selectable={false} style={b.say}>{sound(vowel.letter)}</Text>}
      <View style={{ width: "88%", height: 14, flexDirection: "row", gap: 4 }}>
        {/* A short vowel fills one box; a long one fills two. */}
        <View style={{ flex: vowel.beats, borderRadius: 7, backgroundColor: PALETTE.white, borderWidth: 1, borderColor: tone.ink, overflow: "hidden" }}>
          <Animated.View style={{ height: "100%", backgroundColor: tone.ink, width: fill.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) }} />
          {long && <View style={{ position: "absolute", left: "50%", width: 2, height: "100%", backgroundColor: tone.bg }} />}
        </View>
        {!long && <View style={{ flex: 1 }} />}
      </View>
      <Text selectable={false} style={[b.en, b.center, { fontWeight: "900", color: tone.ink }]}>{done ? "✓ " : ""}{t(long ? "HOLD · 2 beats" : "TAP · 1 beat")}</Text>
    </Pressable>
  );
}

export function WordCard({ word, guide, tone }: { word: VowelWord; guide: boolean; tone: "red" | "blue" }) {
  const t = useT(), sound = useSound();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Hear ${word.ta}. ${word.en}${word.book ? ". Book Tamil" : ""}`} onPress={() => hear(word.ta)} style={[b.tile, { flex: 1, alignItems: "center" }]}>
      <WordPicture ta={word.ta} icon={word.icon} size={140} />
      <Marked word={{ ta: word.ta, parts: ["", word.ta[0], word.ta.slice(1)] }} tone={tone} style={b.center} />
      {guide && <Text style={[b.say, b.center]}>{sound(word.ta)}</Text>}
      <Text style={[b.en, b.center]}>{t(word.en)}</Text>
      <AtHome word={word} />
    </Pressable>
  );
}
export function AtHome({ word }: { word: VowelWord }) {
  const t = useT();
  if (!word.book && !word.home) return null;
  return <Text style={[b.say, b.center, word.book && { color: "#8A5200" }]}>{word.book ? t("📜 Book Tamil") : ""}{word.book && word.home ? " · " : ""}{word.home ? `🗣️ ${word.home}` : ""}</Text>;
}

/** How this pair compares with Hindi: already known, or something to listen for. */
function HomeNote({ letter }: { letter: string }) {
  const home = useHome(), note = VOWEL_NOTES[letter];
  if (home !== "hi" || !note) return null;
  return <View style={[b.rule, !note.easy && { borderColor: PALETTE.coral }]}><Text style={b.label}>{note.easy ? "🌉 यह आपको आता है" : "⚠️ हिन्दी से अलग"}</Text><Text style={b.ruleText}>{note.say}</Text><KiliSays text={note.say.replace(/[\u0B80-\u0BFF]+/gu, (x) => ({ எ: "छोटा ए", ஏ: "लंबा ए", ஒ: "छोटा ओ", ஓ: "लंबा ओ", ஐ: "यह स्वर", ஔ: "दूसरे स्वर" })[x] ?? "")} /></View>;
}
function Hook({ children }: { children: React.ReactNode }) {
  const t = useT();
  return <View style={[b.tip, { paddingVertical: 10 }]}><Text style={[b.label, { color: PALETTE.leafDark }]}>{t("🧠 REMEMBER IT")}</Text><Text style={b.ruleText}>{children}</Text></View>;
}

/** Keys on top, what to remember, then one word for each. */
function Keys({ vowels, guide, both }: { vowels: [Vowel, Vowel]; guide: boolean; both: string }) {
  const t = useT();
  const [note, setNote] = useState("");
  return (
    <>
      <View style={{ flexDirection: "row", gap: 12 }}>
        {vowels.map((x) => <VowelKey key={x.letter} vowel={x} guide={guide} onBeat={(full) => { if (full && x.beats === 2) playSfx("catch"); setNote(full ? "" : `Keep holding ${x.letter} until the bar is full.`); }} />)}
      </View>
      <View style={{ minHeight: 44, justifyContent: "center" }}>
        {note ? <Text accessibilityLiveRegion="polite" style={[p.tip, { color: PALETTE.maroon, fontWeight: "800" }]}>{t(note)}</Text>
          : <Pressable accessibilityRole="button" style={p.link} onPress={() => hearInTurn(vowels.map((x) => x.letter))}><Text style={p.linkText}>🔊 {t(both)}</Text></Pressable>}
      </View>
    </>
  );
}

export function PairCard({ pair, guide }: { pair: Pair; guide: boolean }) {
  const t = useT();
  return (
    <>
      <Text style={p.big}>{pair.short.letter} ↔ {pair.long.letter}</Text>
      <Keys vowels={[pair.short, pair.long]} guide={guide} both="Hear them side by side" />
      <HomeNote letter={pair.short.letter} />
      <Hook>{t(pair.hook)}</Hook>
      <View style={{ flexDirection: "row", gap: 12 }}><WordCard word={pair.short.words[0]} guide={guide} tone="red" /><WordCard word={pair.long.words[0]} guide={guide} tone="blue" /></View>
    </>
  );
}
export function HeroCard({ heroes, guide }: { heroes: Hero[]; guide: boolean }) {
  const t = useT();
  const [one, two] = heroes;
  return (
    <>
      <View><Text style={p.big}>{t("🦸 The two solo heroes")}</Text><Text style={[p.lead, b.center]}>{t("No short twin. Always hold for 2 beats.")}</Text></View>
      <Keys vowels={[one.vowel, two.vowel]} guide={guide} both="Hear both heroes" />
      <HomeNote letter={one.vowel.letter} />
      <Hook>{heroes.map((h) => `${h.vowel.letter}: ${t(h.hook)}`).join("\n")}</Hook>
      <View style={{ flexDirection: "row", gap: 12 }}>{heroes.map((h) => <WordCard key={h.vowel.letter} word={h.vowel.words[0]} guide={guide} tone="blue" />)}</View>
    </>
  );
}
