import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { speakTamil, stopSpeaking } from "../lib/api";
import { fits, LIVES, makeCatch, ROUNDS, roundSeconds, starsFor, WORLDS, type Catch, type Tile, type WorldId } from "../lib/catch";
import { playSfx } from "../lib/sfx";
import { PALETTE } from "../lib/theme";
import { CatchScene, SCENE } from "./CatchScene";
import { Frame, p } from "./challenges/Parts";
import { useSound, useT } from "./HomeLanguage";
import { BouncyButton, ConfettiBurst, ReactionPop, WiggleShake } from "./MotionPrimitives";
import { useCalm } from "./stage/useCalm";

const say = (ta: string) => void speakTamil(ta).catch(() => {});

/** Where a tile is while the round’s clock runs from 0 to 1. Every place moves in its own way. */
function path(world: WorldId, i: number, count: number, w: number, clock: Animated.Value, calm: boolean, H: number) {
  const to = (inputRange: number[], outputRange: number[]) => (calm ? new Animated.Value(outputRange[Math.floor(outputRange.length / 2)]) : clock.interpolate({ inputRange, outputRange }));
  const still = (v: number) => new Animated.Value(v);
  if (world === "grove") {
    const wide = w / count - 10;
    return { width: wide, x: still(5 + i * (w / count)), y: calm ? still(110) : to([0, 1], [30 - ((i * 37) % 60), H - 104]) };
  }
  if (world === "beach") {
    const wide = Math.min(170, w * 0.46), a = 8, b = w - wide - 8, y = still(62 + i * 70);
    return { width: wide, x: i % 2 ? to([0, 0.34, 0.67, 1], [b, a, b, a]) : to([0, 0.34, 0.67, 1], [a, b, a, b]), y };
  }
  if (world === "lamps") {
    const perRow = 3, row = Math.floor(i / perRow), col = i % perRow, rows = Math.ceil(count / perRow), wide = w / perRow - 12;
    const start = H - 104 - row * 104 - (col % 2) * 18, climb = start - ((rows - 1 - row) * 104 + (1 - (col % 2)) * 18);
    const x = 6 + col * (w / perRow);
    return { width: wide, x: to([0, 0.2, 0.4, 0.6, 0.8, 1], [x, x + 6, x - 4, x + 6, x - 4, x]), y: to([0, 1], [start, start - climb]) };
  }
  const col = i % 2, row = Math.floor(i / 2), wide = w / 2 - 22, x = 11 + col * (w / 2), y = 40 + row * 128 + col * 22, k = i % 2 ? -1 : 1;
  const beat = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
  return { width: wide, x: to(beat, beat.map((_, n) => x + (n % 2 ? 9 * k : -9 * k))), y: to(beat, beat.map((_, n) => y + [0, 14, 22, 10, 0, 12, 20, 12, 0][n])) };
}

function Flyer({ tile, icon, world, place, off, onTap }: { tile: Tile; icon: string; world: WorldId; place: ReturnType<typeof path>; off: boolean; onTap: () => void }) {
  const c = SCENE[world];
  return (
    <Animated.View style={{ position: "absolute", left: 0, top: 0, width: place.width, transform: [{ translateX: place.x }, { translateY: place.y }] }}>
      <Pressable accessibilityRole="button" accessibilityLabel={tile.label} disabled={off} onPress={onTap} hitSlop={6}
        style={({ pressed }) => [s.tile, { backgroundColor: c.tile, borderColor: c.edge }, world === "beach" && s.fish, off && { opacity: 0.35 }, pressed && { transform: [{ scale: 0.94 }] }]}>
        <Text style={{ fontSize: world === "beach" ? 24 : 26 }}>{icon}</Text>
        <Text style={[s.label, world === "lamps" && s.letter, [...tile.label].length > 9 && { fontSize: 15, lineHeight: 23 }]}>{tile.label}</Text>
      </Pressable>
    </Animated.View>
  );
}

/** Eight rounds in one of four places. Lives left at the end become stars. */
export function CatchGame({ world, stars, onFinish, onExit }: { world: WorldId; /** Best so far. */ stars: number; onFinish: (stars: number, xp: number) => void; onExit: () => void }) {
  const t = useT(), sound = useSound(), calm = useCalm();
  const w = WORLDS.find((x) => x.id === world)!, c = SCENE[world];
  const field = Math.max(330, Math.min(520, useWindowDimensions().height - 390)); // Taller phones get a taller sky.
  const [phase, setPhase] = useState<"ready" | "play" | "shown" | "end">("ready");
  const [round, setRound] = useState(0);
  const [lives, setLives] = useState(LIVES);
  const [now, setNow] = useState<Catch | null>(null);
  const [caught, setCaught] = useState<string[]>([]);
  const [wrong, setWrong] = useState<Tile[]>([]);
  const [got, setGot] = useState(false);
  const [met, setMet] = useState<Catch[]>([]);
  const [width, setWidth] = useState(0);
  const [shake, setShake] = useState(0);
  const [pop, setPop] = useState(0);
  const clock = useRef(new Animated.Value(0)).current, skip = useRef<string[]>([]);
  const missed = useRef(() => {});
  const places = useMemo(() => (now && width ? now.tiles.map((_, i) => path(world, i, now.tiles.length, width, clock, calm, field)) : []), [now, width, calm, field]);
  const answer = now ? now.tiles.filter((x) => x.at !== undefined).sort((a, b) => a.at! - b.at!) : [];
  const xp = (left: number, words: number) => words * 2 + starsFor(left) * 4;

  useEffect(() => {
    if (phase !== "play" || !now) return;
    clock.setValue(0);
    const run = Animated.timing(clock, { toValue: 1, duration: roundSeconds(w, round) * 1000, easing: Easing.linear, useNativeDriver: true });
    run.start(({ finished }) => { if (finished) missed.current(); });
    if (world === "beach") say(now.ta);
    return () => run.stop();
  }, [phase, now]);
  useEffect(() => () => void stopSpeaking(), []);

  function deal(n: number) {
    const next = makeCatch(world, n, skip.current, t);
    skip.current.push(next.key);
    setRound(n); setNow(next); setCaught([]); setWrong([]); setGot(false); setPhase("play");
  }
  function start() { playSfx("fanfare"); setLives(LIVES); setMet([]); deal(0); }
  function settle(won: boolean) {
    setGot(won); setPhase("shown");
    setMet((all) => [...all, now!]);
    say(now!.ta);
  }
  missed.current = () => { playSfx("wrong"); setShake((n) => n + 1); setLives((n) => n - 1); settle(false); };
  function tap(tile: Tile) {
    if (phase !== "play" || !now) return;
    if (!fits(now, tile, caught.length)) {
      playSfx("wrong"); setShake(shake + 1); setLives(lives - 1);
      // A letter or word that belongs later stays; one that never fits goes dim.
      if (tile.at === undefined) setWrong([...wrong, tile]);
      if (lives <= 1) settle(false);
      return;
    }
    playSfx("catch", caught.length + 1); setPop(pop + 1);
    setCaught([...caught, tile.id]);
    if (caught.length + 1 === now.need) settle(true);
  }
  function forward() {
    if (lives > 0 && round + 1 < ROUNDS) return deal(round + 1);
    playSfx(lives > 0 ? "fanfare" : "tap");
    onFinish(lives > 0 ? starsFor(lives) : 0, xp(Math.max(0, lives), met.length));
    setPhase("end");
  }

  const hearts = <Text accessibilityLabel={`${Math.max(0, lives)} / ${LIVES}`}>{"❤️".repeat(Math.max(0, lives))}{"🤍".repeat(LIVES - Math.max(0, lives))}</Text>;
  if (phase === "ready" || phase === "end") {
    const won = phase === "end" && lives > 0;
    return (
      <Frame title={`${w.icon} ${t(w.name)}`} onExit={onExit}
        foot={<BouncyButton onPress={start} color={PALETTE.leafGreen} lipColor={PALETTE.leafDark}><Text style={p.go}>{t(phase === "end" ? "Play again with new words" : "Start catching")}</Text></BouncyButton>}>
        <ConfettiBurst triggerKey={won ? 1 : 0} />
        <View style={s.cover}><CatchScene world={world} /><Image source={require("../assets/kili.webp")} accessible={false} style={s.kili} /></View>
        {phase === "ready" ? <>
          <Text style={p.big}>{t(w.how)}</Text>
          <Text style={p.tip}>{t(`${ROUNDS} rounds. You have ${LIVES} hearts, and each one you keep is a star.`)}</Text>
          {stars > 0 && <Text style={s.stars}>{"★".repeat(stars)}{"☆".repeat(3 - stars)}</Text>}
        </> : <>
          <Text style={s.stars}>{"★".repeat(won ? starsFor(lives) : 0)}{"☆".repeat(3 - (won ? starsFor(lives) : 0))}</Text>
          <Text style={p.big}>{t(lives === LIVES ? "You caught them all!" : won ? "Well done!" : "Out of hearts. Try once more!")}</Text>
          <Text style={[p.choiceTitle, { marginTop: 8 }]}>{t("Words you met")}</Text>
          {met.map((x) => (
            <Pressable key={x.key} accessibilityRole="button" accessibilityLabel={`🔊 ${x.ta}`} style={p.hear} onPress={() => say(x.ta)}>
              <Text style={{ fontSize: 20 }}>🔊</Text>
              <View style={{ flex: 1 }}><Text style={p.ta}>{x.ta}</Text><Text style={p.en}>{sound(x.ta)} = {t(x.en)}</Text></View>
            </Pressable>
          ))}
        </>}
      </Frame>
    );
  }
  if (!now) return null;
  const last = wrong.at(-1);
  return (
    <Frame title={`${w.icon} ${t(w.name)}`} note={`${round + 1}/${ROUNDS}`} onExit={onExit}
      foot={phase === "shown" ? <BouncyButton onPress={forward}><Text style={p.go}>{t(lives > 0 && round + 1 < ROUNDS ? "Next round" : "See your score")}</Text></BouncyButton> : null}>
      <View style={[s.mission, { backgroundColor: c.frame }]}>
        <View style={{ flex: 1 }}>
          <Text style={s.goal}>{t(w.goal)}</Text>
          {world !== "beach" && <Text style={s.want}>{now.icon ? `${now.icon} ` : ""}{t(now.en)}</Text>}
        </View>
        {world === "beach" && <Pressable accessibilityRole="button" accessibilityLabel={t("Listen again")} style={s.again} onPress={() => say(now.ta)}><Text style={{ fontSize: 26 }}>🔊</Text></Pressable>}
        <View style={{ alignItems: "flex-end" }}>{hearts}</View>
      </View>
      <WiggleShake triggerKey={shake}>
        <View style={[s.arena, { height: field + 6, borderColor: c.deep }]} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width - 6)}>
          <CatchScene world={world} />
          <View style={s.track}><Animated.View style={[s.bar, { transform: [{ scaleX: clock.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) }] }]} /></View>
          {phase === "play" && places.map((place, i) => {
            const tile = now.tiles[i];
            return caught.includes(tile.id) ? null : <Flyer key={`${now.key}${tile.id}`} tile={tile} icon={w.icon} world={world} place={place} off={wrong.includes(tile)} onTap={() => tap(tile)} />;
          })}
          {phase === "shown" && (
            <View style={s.answer} accessibilityLiveRegion="polite">
              <Text style={{ fontSize: 44 }}>{got ? now.icon ?? "🎉" : "🌱"}</Text>
              <Text style={s.tick}>{t(got ? "Caught!" : "It was this one")}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`🔊 ${now.ta}`} onPress={() => say(now.ta)}><Text style={s.big}>{now.ta} 🔊</Text></Pressable>
              <Text style={p.lead}>{sound(now.ta)}</Text>
              <Text style={[p.lead, { fontWeight: "800", textAlign: "center" }]}>{t(now.en)}</Text>
            </View>
          )}
          <View pointerEvents="none" style={s.catcher}><ReactionPop triggerKey={pop}><Image source={require("../assets/kili-small.png")} style={s.small} /></ReactionPop></View>
        </View>
      </WiggleShake>
      {now.need > 1 && phase === "play" && (
        <View style={s.slots}>{answer.map((x, i) => <View key={x.id} style={[s.slot, i < caught.length && s.full]}><Text style={s.slotText}>{i < caught.length ? x.label : " "}</Text></View>)}</View>
      )}
      {!!last?.en && phase === "play" && <Text accessibilityLiveRegion="polite" style={p.tip}>{last.label} = {t(last.en)}</Text>}
    </Frame>
  );
}

const s = StyleSheet.create({
  cover: { height: 210, borderRadius: 24, overflow: "hidden", alignItems: "center", justifyContent: "flex-end" },
  kili: { width: 104, height: 104, borderRadius: 52, borderWidth: 4, borderColor: PALETTE.gold, marginBottom: 14 },
  stars: { fontSize: 40, lineHeight: 52, color: PALETTE.goldDark, textAlign: "center", letterSpacing: 4 },
  mission: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 72, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8 },
  goal: { color: PALETTE.white, fontSize: 14, lineHeight: 22, fontWeight: "700" },
  want: { color: PALETTE.white, fontSize: 20, lineHeight: 31, fontWeight: "900" },
  again: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center", backgroundColor: PALETTE.white },
  arena: { borderRadius: 24, borderWidth: 3, overflow: "hidden" },
  track: { height: 7, backgroundColor: "rgba(0,0,0,0.25)" },
  bar: { width: "100%", height: "100%", backgroundColor: PALETTE.gold, transformOrigin: "left" },
  tile: { minHeight: 72, alignItems: "center", justifyContent: "center", borderRadius: 20, borderWidth: 2, borderBottomWidth: 5, paddingHorizontal: 6, paddingVertical: 4 },
  fish: { flexDirection: "row", minHeight: 58, gap: 6, borderRadius: 29, paddingHorizontal: 12 },
  label: { flexShrink: 1, fontSize: 18, lineHeight: 27, fontWeight: "900", color: PALETTE.ink, textAlign: "center" },
  letter: { fontSize: 27, lineHeight: 40 },
  catcher: { position: "absolute", left: 10, bottom: 6 },
  small: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: PALETTE.gold },
  answer: { position: "absolute", left: 16, right: 16, top: 44, alignItems: "center", backgroundColor: "#FFFDF6", borderRadius: 24, padding: 16, gap: 4 },
  tick: { fontSize: 17, lineHeight: 26, fontWeight: "900", color: PALETTE.leafDark },
  big: { fontSize: 28, lineHeight: 44, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  slots: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 },
  slot: { minWidth: 52, minHeight: 48, borderRadius: 12, borderWidth: 2, borderStyle: "dashed", borderColor: PALETTE.bronze, alignItems: "center", justifyContent: "center", paddingHorizontal: 10 },
  full: { borderStyle: "solid", borderColor: PALETTE.leafGreen, backgroundColor: PALETTE.leafBg },
  slotText: { fontSize: 19, lineHeight: 30, fontWeight: "900", color: PALETTE.ink },
});
