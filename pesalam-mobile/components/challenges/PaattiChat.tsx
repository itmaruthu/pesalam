import { useSound } from "../HomeLanguage";
import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { askPaatti, transcribeDetailed, type ChatLine } from "../../lib/api";
import { guide } from "../../lib/roman";
import { CHAT_TURNS, MISSIONS, tamilShare, type Mission, type Say } from "../../lib/challenges";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { useMic } from "../../lib/useMic";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { Stage } from "../stage/Stage";
import { useVoice } from "../stage/useVoice";
import { Choice, Frame, Hear, Mic, p } from "./Parts";

type Props = { won: string[]; left: number; showRoman: boolean; onStart: () => void; onWin: (id: string) => void; onExit: () => void };

/** No script: Paatti answers whatever the learner says, until every goal is reached. */
export function PaattiChat(props: Props) {
  const [mission, setMission] = useState<Mission | null>(null);
  if (mission) return <Talk key={mission.id} mission={mission} {...props} onExit={() => setMission(null)} />;
  return (
    <Frame title="Talk freely with Paatti" note={`${props.left} left today`} onExit={props.onExit}>
      <Text style={p.lead}>Nothing to repeat here. Say it your own way and Paatti will answer. Pick a mission.</Text>
      {MISSIONS.map((m) => (
        <Choice key={m.id} icon={m.icon} title={m.title} text={m.brief} right={props.won.includes(`paatti:${m.id}`) ? "✓ Done" : undefined}
          onPress={() => { playSfx("tap"); setMission(m); }} />
      ))}
      <Text style={p.tip}>What you say is sent to Sarvam AI so that Paatti can answer. Don’t share private details.</Text>
    </Frame>
  );
}

function Talk({ mission, won, left, showRoman, onStart, onWin, onExit }: Props & { mission: Mission }) {
  const sound = useSound();
  const { width } = useWindowDimensions();
  const wide = Math.min(width, 540) - 24;
  const voice = useVoice();
  const [begun, setBegun] = useState(false);
  const [lines, setLines] = useState<ChatLine[]>([{ who: "paatti", text: mission.open.ta }]);
  const [reply, setReply] = useState<Say>(mission.open);
  const [goals, setGoals] = useState<string[]>([]);
  const [polite, setPolite] = useState(true);
  const [english, setEnglish] = useState(false);
  const [ideas, setIdeas] = useState(false);
  const [note, setNote] = useState("");
  const [thinking, setThinking] = useState(false);
  const [end, setEnd] = useState<"won" | "over" | null>(null);
  const [first] = useState(() => !won.includes(`paatti:${mission.id}`));
  const started = useRef(false);
  const said = lines.filter((l) => l.who === "me");

  const paatti = (line: Say, happy = false) => void voice.say(line.ta, "them", "avvai", { emotion: happy ? "happy" : undefined });
  useEffect(() => {
    if (!begun) return;
    const t = setTimeout(() => paatti(mission.open), 1300);
    return () => clearTimeout(t);
  }, [begun]);

  async function send(text: string, stillHere: () => boolean) {
    const next: ChatLine[] = [...lines, { who: "me", text: text.slice(0, 240) }];
    setThinking(true);
    setNote("Paatti is thinking…");
    const res = await askPaatti(mission.id, next, goals);
    if (!stillHere()) return;
    setThinking(false);
    // The line is only kept once Paatti has heard it, so a failed turn costs nothing.
    if (!res.ok) return setNote(res.message);
    if (!started.current) { started.current = true; onStart(); }
    const { reply: r, goals: reached, won: done, polite: kind } = res.data;
    const all = reached;
    if (all.length > goals.length) playSfx("win");
    setGoals(all);
    setPolite(kind);
    setLines([...next, { who: "paatti", text: r.ta }]);
    setReply(r);
    setEnglish(false);
    setIdeas(false);
    setNote("");
    paatti(r, done);
    if (done) { playSfx("fanfare"); setEnd("won"); onWin(mission.id); }
    else if (next.filter((l) => l.who === "me").length >= CHAT_TURNS) setEnd("over");
  }

  const mic = useMic(async (uri) => {
    const stillHere = mic.currentTurn();
    setNote("Listening with Sarvam…");
    const res = await transcribeDetailed(uri);
    if (!stillHere()) return;
    if (!res.ok) return setNote(res.message);
    await send(res.transcript, stillHere);
  }, setNote, 12_000);
  const recording = mic.state === "recording";

  const stage = (
    <Stage place={mission.place} them="paatti" height={wide * 0.57} curtain={begun} themHere meHere={begun}
      meDoes={{ gesture: recording ? "heart" : end === "won" ? "laugh" : "listen", mood: end === "won" ? "happy" : "calm" }}
      themDoes={{ gesture: thinking ? "think" : end === "won" ? "bless" : recording ? "listen" : voice.speaking === "them" ? "welcome" : "rest", mood: end === "won" ? "happy" : "calm" }}
      speaking={voice.speaking} mouth={voice.mouth} label={`Paatti and you. ${mission.brief}`} />
  );
  const list = (
    <View style={p.card}>
      <Text style={p.label}>YOUR MISSION</Text>
      {mission.goals.map((g) => (
        <Text key={g.id} accessibilityLabel={`${g.label}. ${goals.includes(g.id) ? "Done" : "Not yet"}`} style={[p.lead, goals.includes(g.id) && { color: PALETTE.leafDark, fontWeight: "900" }]}>
          {goals.includes(g.id) ? "✅" : "⬜"}  {g.label}
        </Text>
      ))}
    </View>
  );

  if (!begun)
    return (
      <Frame title={mission.title} onExit={onExit} stage={stage} foot={
        <BouncyButton disabled={!left} onPress={() => setBegun(true)} color={PALETTE.gold} lipColor={PALETTE.goldDark}>
          <Text style={[p.go, { color: PALETTE.ink }]}>{left ? "▶ Open the curtain" : "Paatti is resting until tomorrow"}</Text>
        </BouncyButton>}>
        <Text style={p.lead}>{mission.brief}</Text>
        {list}
        <Text style={p.tip}>You have {CHAT_TURNS} turns. Mixing in English is fine; Paatti will still understand.</Text>
      </Frame>
    );

  const lit = voice.speaking === "them" ? voice.word : -1;
  return (
    <Frame title={mission.title} note={end ? undefined : `${CHAT_TURNS - said.length} turns`} onExit={onExit} stage={stage}
      foot={end && <BouncyButton onPress={onExit} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{end === "won" ? "Choose another mission →" : "Back to the missions"}</Text></BouncyButton>}>
      {end === "won" && <ConfettiBurst triggerKey={1} />}
      {said.length > 0 && <View style={[p.card, p.mine]}><Text style={p.label}>YOU SAID</Text><Text style={p.ta}>{said[said.length - 1].text}</Text></View>}
      <Pressable accessibilityRole="button" accessibilityLabel={`Paatti: ${reply.ta}. ${english ? reply.en : ""} Tap to hear.`} style={[p.card, { borderColor: PALETTE.gold }]} onPress={() => paatti(reply)}>
        <Text style={p.label}>PAATTI  🔊</Text>
        <View style={[p.words, { justifyContent: "flex-start" }]}>
          {reply.ta.split(/\s+/).map((w, i) => <View key={i} style={[p.word, i === lit && p.now]}><Text style={p.ta}>{w}</Text></View>)}
        </View>
        {showRoman && <Text style={p.roman}>{sound(reply.ta, guide(reply.ta, reply.roman))}</Text>}
        {(english || end) && <Text style={p.lead}>{reply.en}</Text>}
      </Pressable>
      {!end && <View style={p.row}>
        {!english && <Pressable accessibilityRole="button" style={p.link} onPress={() => setEnglish(true)}><Text style={p.linkText}>What did she say?</Text></Pressable>}
        <Pressable accessibilityRole="button" style={p.link} onPress={() => void voice.say(reply.ta, "them", "avvai", { slow: true })}><Text style={p.linkText}>🐢 Slowly</Text></Pressable>
      </View>}
      {end ? <>
        <Text style={p.big}>{end === "won" ? "அருமை! You did it in your own words!" : "It is getting late…"}</Text>
        <Text style={[p.lead, { textAlign: "center" }]}>
          {goals.length}/{mission.goals.length} goals  ·  {tamilShare(said.map((l) => l.text))}% in Tamil{polite ? "  ·  🙏 polite" : ""}
        </Text>
        {end === "won" ? first && <Text style={p.tip}>🪙 Reward saved in your bank.</Text> : <Text style={p.tip}>Here is how you could say the rest. Tap to hear, then try again.</Text>}
        {mission.goals.filter((g) => end === "won" || !goals.includes(g.id)).map((g) => <Hear key={g.id} line={g.idea} showRoman={showRoman} onPress={() => void voice.say(g.idea.ta, "me", "kid")} />)}
      </> : <>
        <Mic state={mic.state} disabled={thinking} onPress={() => { voice.hush(); if (!recording) setNote(""); void mic.toggle(); }} />
        <Text accessibilityLiveRegion="polite" style={p.tip}>{recording ? "Speak now. Tap to stop." : note || "Tap the mic and answer Paatti."}</Text>
        {list}
        {ideas
          ? mission.goals.filter((g) => !goals.includes(g.id)).map((g) => <Hear key={g.id} line={g.idea} showRoman={showRoman} onPress={() => void voice.say(g.idea.ta, "me", "kid")} />)
          : <Pressable accessibilityRole="button" style={p.link} onPress={() => setIdeas(true)}><Text style={p.linkText}>💡 Give me an idea</Text></Pressable>}
      </>}
    </Frame>
  );
}
