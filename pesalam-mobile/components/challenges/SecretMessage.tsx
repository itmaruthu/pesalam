import React, { useRef, useState } from "react";
import { Animated, Easing, Image, Platform, Pressable, Text, useWindowDimensions, View } from "react-native";
import { sendSecret } from "../../lib/api";
import { isTamilEnough, MATCH, SCROLLS, type Scroll } from "../../lib/challenges";
import { CAST } from "../../lib/cast";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { useMic } from "../../lib/useMic";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { Stage } from "../stage/Stage";
import { useVoice } from "../stage/useVoice";
import { Choice, Frame, Hear, Mic, p } from "./Parts";

type Props = { won: string[]; showRoman: boolean; onWin: (id: string) => void; onExit: () => void };
const native = Platform.OS !== "web";
const kili = require("../../assets/kili.webp");

/** Read it in English, say it in Tamil, and see what the other person really understood. */
export function SecretMessage(props: Props) {
  const [scroll, setScroll] = useState<Scroll | null>(null);
  if (scroll) return <Deliver key={scroll.id} scroll={scroll} {...props} onExit={() => setScroll(null)} />;
  return (
    <Frame title="Kili’s secret message" onExit={props.onExit}>
      <Text style={p.lead}>Kili carries only Tamil. Say each message your own way, and see what the villagers understand.</Text>
      {SCROLLS.map((x) => (
        <Choice key={x.id} icon={x.icon} title={x.title} text={`${x.secrets.length} messages for ${x.who === "Arun" || x.who === "Amma" ? x.who : "the neighbour"}`} right={props.won.includes(`secret:${x.id}`) ? "✓ Done" : undefined}
          onPress={() => { playSfx("tap"); setScroll(x); }} />
      ))}
    </Frame>
  );
}

type Result = { good: boolean; said: string; understood: string; tamil: boolean };

function Deliver({ scroll, won, showRoman, onWin, onExit }: Props & { scroll: Scroll }) {
  const { width } = useWindowDimensions();
  const wide = Math.min(width, 540) - 24;
  const voice = useVoice();
  const [at, setAt] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [delivered, setDelivered] = useState(0);
  const [helped, setHelped] = useState(false);
  const [shown, setShown] = useState(false); // The model answer.
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);
  const [first] = useState(() => !won.includes(`secret:${scroll.id}`));
  const secret = scroll.secrets[at];
  const them = CAST[scroll.them].wear === "shirt" ? "anna" : "akka";
  const fly = useRef(new Animated.Value(0)).current;
  const move = (toValue: number, ms: number) => Animated.timing(fly, { toValue, duration: ms, easing: Easing.inOut(Easing.quad), useNativeDriver: native }).start();

  const mic = useMic(async (uri) => {
    const stillHere = mic.currentTurn();
    setNote("Kili is on the way…");
    move(1, 1600);
    const res = await sendSecret(uri, secret.en);
    if (!stillHere()) return;
    if (!res.ok) { move(0, 700); return setNote(res.message); }
    const { transcript, understood, match } = res.data;
    if (!transcript) { move(0, 700); return setNote("Did not catch any speech. Try speaking closer to the mic."); }
    const tamil = isTamilEnough(transcript);
    const good = tamil && match >= MATCH;
    setResult({ good, said: transcript, understood, tamil });
    setNote("");
    playSfx(good ? "win" : "wrong");
    if (good) { setDelivered((n) => n + 1); setShown(true); }
    else move(0, 1100);
  }, setNote, 10_000);
  const recording = mic.state === "recording";

  function next() {
    mic.reset();
    voice.hush();
    move(0, 600);
    setResult(null); setShown(false); setNote("");
    if (at < scroll.secrets.length - 1) return setAt(at + 1);
    setDone(true);
    if (delivered === scroll.secrets.length) { playSfx("fanfare"); onWin(scroll.id); }
  }

  const good = !!result?.good || done;
  const stage = (
    <Stage place={scroll.place} them={scroll.them} height={wide * 0.57} curtain speaking={voice.speaking} mouth={voice.mouth}
      meDoes={{ gesture: recording ? "heart" : good ? "laugh" : "wave", mood: good ? "happy" : "calm" }}
      themDoes={{ gesture: good ? "laugh" : result ? "search" : "listen", mood: good ? "happy" : "calm" }}
      label={`Kili flies from you to ${scroll.who}.`}>
      <Animated.View pointerEvents="none" style={{ position: "absolute", top: 14, left: 0, transform: [
        { translateX: fly.interpolate({ inputRange: [0, 1], outputRange: [wide * 0.06, wide * 0.44] }) },
        { translateY: fly.interpolate({ inputRange: [0, 0.5, 1], outputRange: [34, -8, 44] }) },
        { rotate: fly.interpolate({ inputRange: [0, 0.5, 1], outputRange: ["0deg", "14deg", "0deg"] }) },
      ] }}>
        <Image source={kili} style={{ width: 50, height: 50, borderRadius: 25, borderWidth: 2, borderColor: PALETTE.gold }} />
      </Animated.View>
    </Stage>
  );

  if (done) {
    const all = delivered === scroll.secrets.length;
    return (
      <Frame title={scroll.title} onExit={onExit} stage={stage} foot={<BouncyButton onPress={onExit} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{all ? "Choose another scroll →" : "Back to the scrolls"}</Text></BouncyButton>}>
        {all && <ConfettiBurst triggerKey={1} />}
        <Text style={p.big}>{all ? "அருமை! Every message arrived!" : `${delivered} of ${scroll.secrets.length} messages arrived`}</Text>
        <Text style={p.tip}>{all ? (first ? "🪙 Reward saved in your bank." : "Good practice!") : "Deliver all of them in one go to finish this scroll."}{all && !helped ? " And you needed no hints." : ""}</Text>
        {scroll.secrets.map((x) => <Hear key={x.id} line={x} showRoman={showRoman} onPress={() => void voice.say(x.ta, "me", "kid")} />)}
      </Frame>
    );
  }

  return (
    <Frame title={scroll.title} note={`${at + 1} of ${scroll.secrets.length}`} onExit={onExit} stage={stage}
      foot={result?.good
        ? <BouncyButton onPress={next} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{at < scroll.secrets.length - 1 ? "Next message →" : "Finish →"}</Text></BouncyButton>
        : result && !recording && mic.state === "idle" ? <Pressable accessibilityRole="button" style={p.link} onPress={next}><Text style={p.linkText}>Skip this message</Text></Pressable> : null}>
      <View style={[p.card, { backgroundColor: PALETTE.ivoryMission, borderColor: PALETTE.gold }]}>
        <Text style={p.label}>TELL {scroll.who.toUpperCase()}, IN TAMIL</Text>
        <Text style={{ fontSize: 22, lineHeight: 30, fontWeight: "900", color: PALETTE.ink }}>{secret.en}</Text>
      </View>
      {result && <View accessibilityLiveRegion="polite" style={[p.card, result.good && p.mine]}>
        <Text style={p.label}>YOU SAID</Text>
        <Text style={p.ta}>{result.said}</Text>
        <Text style={[p.label, { marginTop: 6 }]}>{scroll.who.toUpperCase()} UNDERSTOOD</Text>
        <Text style={p.lead}>“{result.understood}”</Text>
        <Text style={[p.lead, { fontWeight: "900", color: result.good ? PALETTE.leafDark : PALETTE.maroon }]}>
          {result.good ? "✅ Message delivered!" : !result.tamil ? "Kili carries only Tamil. Try it without English." : "Not quite the same message. Try again."}
        </Text>
      </View>}
      {shown && <>
        <Text style={p.label}>{result?.good ? "ONE NATURAL WAY TO SAY IT" : "HERE IS ONE WAY"}</Text>
        <Hear line={secret} showRoman={showRoman} onPress={() => void voice.say(secret.ta, "them", them)} />
      </>}
      {!result?.good && <>
        <Mic state={mic.state} onPress={() => { voice.hush(); if (!recording) { setResult(null); setNote(""); } void mic.toggle(); }} />
        <Text accessibilityLiveRegion="polite" style={p.tip}>{recording ? "Speak now. Tap to stop." : note || "Tap the mic and say it in Tamil."}</Text>
        {!shown && <Pressable accessibilityRole="button" style={p.link} onPress={() => { setShown(true); setHelped(true); }}><Text style={p.linkText}>💡 Show me one way</Text></Pressable>}
      </>}
    </Frame>
  );
}
