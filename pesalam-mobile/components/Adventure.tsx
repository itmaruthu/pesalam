import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { fuse, guardians, puzzle, vowels, worlds } from "../lib/adventure";
import { Activities, type GameProps } from "./Activities";
import type { ProgressState } from "../lib/progress";
import { speakTamil } from "../lib/api";
import { PALETTE as p } from "../lib/theme";
import { useT } from "./HomeLanguage";
import { KiliBanner } from "./KiliBanner";

type Props = GameProps & {
  story: ProgressState["adventure"];
  collect: (letter: string) => void;
  finish: (index: number) => void;
};

function Button({ label, action, active = false }: { label: string; action: () => void; active?: boolean }) {
  const t = useT();
  return <Pressable accessibilityRole="button" onPress={action}
    style={({ pressed }) => [s.button, active && { backgroundColor: p.leafDark }, pressed && { opacity: 0.7 }]}>
    <Text style={[s.text, active && { color: p.white }]}>{t(label)}</Text>
  </Pressable>;
}

export function Adventure({ story, collect, finish, state, update }: Props) {
  const t = useT();
  const [index, select] = useState<number | null>(null);
  const [stage, setStage] = useState<"fusion" | "build" | "talk" | "won">("fusion");
  const [base, setBase] = useState("க்");
  const [result, show] = useState("");
  const [used, useTiles] = useState<string[]>([]);
  const [feedback, say] = useState("");
  const [silent, setSilent] = useState(false);
  // The browser's own Tamil voice does not exist on a phone, so this uses the app's teacher like every other lesson.
  const play = (text: string) => {
    setSilent(false);
    void speakTamil(text, { teacher: "friend", slow: true }).then((r) => { if (r.engine === "silent" && r.problem) setSilent(true); }).catch(() => setSilent(true));
  };
  const start = (i: number | null) => {
    select(i);
    setStage("fusion");
    show("");
    useTiles([]);
    say("");
    setSilent(false);
  };
  const lab = index === -1;
  const i = index === null || lab ? 0 : index;
  const w = worlds[i];
  const { choices, replies, base: targetBase } = puzzle(i);
  const level = state.village.level;
  const tiles = level === "Guided" ? choices.slice(0,-1) : level === "Challenge" ? ["கா", ...choices, "தி"] : choices;
  const consonant = lab ? base : targetBase;
  const word = w.tiles.join("");
  const complete = story.pieces === worlds.length;

  return <View style={s.card}>
    <Text style={s.title}>தமிழுலகம் · {story.pieces}/8 📜</Text>
    {index === null ? <>
      <Text style={s.text}>{t(complete ? "You restored the lost manuscript!" : "Kili and the Lost Tamil Treasure")}</Text>
      <Text style={s.note}>{t(story.pieces ? "Your village" : "Find eight palm leaves with Kili. Each one adds to your village.")}</Text>
      {!!story.pieces && <Text style={s.title}>{worlds.slice(0, story.pieces).map(x => x.building).join(" ")}</Text>}
      <Activities state={state} update={update} />
      <Button label={`Letter Fusion Lab · ${story.cards.length}/216`} action={() => start(-1)} />
      {worlds.map((x, n) => n > story.pieces
        ? <Text key={x.name} style={s.note}>{t(`🔒 ${x.name} · ${x.goal}`)}</Text>
        : <Button key={x.name} active={n === story.pieces} label={`${x.icon} ${x.name} · ${n < story.pieces ? "Replay" : x.goal}`} action={() => start(n)} />)}
    </> : <>
      <Button label="← Adventure map" action={() => start(null)} />
      <Text style={s.text}>{t(lab ? "Letter Fusion Lab" : w.icon + " " + w.goal)}</Text>
      {stage === "fusion" && <>
        {lab && <View style={s.row}>{guardians.map(c =>
          <Button key={c} label={c} active={base === c} action={() => { setBase(c); show(""); say(""); }} />
        )}</View>}
        <Text style={s.title}>{consonant} + ? = {lab ? result || "…" : w.tiles[0]}</Text>
        <Text style={s.note}>{t(lab ? `Choose a pair · ${story.cards.length}/216 cards` : "Tap the missing vowel")}</Text>
        <View style={s.row}>{vowels.map(v => {
          const card = fuse(consonant, v);
          return <Button key={v} label={lab && story.cards.includes(card) ? v + " ✓" : v}
            active={card === result} action={() => {
              show(card);
              collect(card);
              say(consonant + " + " + v + " = " + card + (story.cards.includes(card) ? "" : " · New card!"));
            }} />;
        })}</View>
        {!!result && <Button label={"🔊 " + result} action={() => play(result)} />}
        {!lab && result === w.tiles[0] && <Button active label="Build the word →" action={() => { say(""); setStage("build"); }} />}
      </>}
      {stage === "build" && <>
        <Text style={s.title}>{w.icon} {level === "Challenge" ? "" : t(w.clue)}</Text>
        <Button label="🔊 Listen for the word" action={() => play(word)} />
        <Text style={s.title}>{used.join("") + " ＿".repeat(w.tiles.length - used.length)}</Text>
        <View style={s.row}>{tiles.filter(c => !used.includes(c)).map(c =>
          <Button key={c} label={c} action={() => {
            if (w.tiles[used.length] !== c) return say("Listen again and try another tile.");
            useTiles([...used, c]);
            say("");
            if (used.length + 1 === w.tiles.length) setStage("talk");
          }} />
        )}</View>
      </>}
      {stage === "talk" && <>
        <Button label={"🔊 " + word} action={() => play(word)} />
        <KiliBanner mood="listening" line={w.ask} hint={t("Tap Kili to listen. Say your answer, then choose it.")} onPress={() => play(w.ask)} />
        {level !== "Challenge" && <Text style={s.note}>{t(w.meaning)}</Text>}
        {replies.map(r => <Button key={r} label={r} action={() => {
          if (r !== w.reply) return say("Try a reply with " + word);
          say(i === story.pieces ? "+100 XP · Palm leaf found! " + w.building : "Great practice!");
          finish(i);
          setStage("won");
        }} />)}
      </>}
      {stage === "won" && <>
        <KiliBanner mood="proud" line={t(complete ? "The manuscript is whole!" : "அருமை!")} hint={t("Practise with family. Tap Kili to hear the question.")} onPress={() => play(w.ask)} />
        <Button label={"🔊 " + w.reply} action={() => play(w.reply)} />
        <Text style={s.note}>{t(w.meaning)}</Text>
      </>}
      {!!feedback && <Text accessibilityLiveRegion="polite" style={s.text}>{t(feedback)}</Text>}
      {silent && <Text style={s.note}>{t("The voice is unavailable right now. Keep playing by tapping.")}</Text>}
      {stage === "won" && <Button active label={complete ? "See my village" : "Continue adventure →"} action={() => start(complete ? null : story.pieces)} />}
    </>}
  </View>;
}

const s = StyleSheet.create({
  card: { margin: 12, padding: 14, gap: 12, borderRadius: 22, backgroundColor: p.ivoryMission },
  title: { color: p.maroonDark, fontSize: 23, fontWeight: "900", textAlign: "center" },
  text: { color: p.indigoDark, fontSize: 17, fontWeight: "700", textAlign: "center" },
  note: { color: p.inkMuted, fontSize: 15, textAlign: "center" },
  row: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 },
  button: { backgroundColor: p.white, minWidth: 48, minHeight: 48, justifyContent: "center", padding: 9, borderRadius: 14, borderBottomWidth: 3, borderColor: p.goldBorder },
});
