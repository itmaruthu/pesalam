import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, StyleSheet, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import type { Gesture, LookId, Mood } from "../../lib/cast";
import { Actor, type MouthLine } from "./Actor";
import { FLOOR, PlaceBack, PlaceFront, STAGE_H, STAGE_W, type PlaceId } from "./Places";
import { useCalm } from "./useCalm";

const native = Platform.OS !== "web";
export type Doing = { gesture: Gesture; mood: Mood; prop?: string };
// Where the two people stand. In the auto they sit low, and the driver watches the road; on the phone each stays at home.
const MARKS: Partial<Record<PlaceId, [me: number, them: number]>> = { call: [92, 272], ride: [138, 212], auto: [104, 206], hotel: [186, 272], dining: [82, 278], thinnai: [118, 238], temple: [112, 238], clinic: [150, 262] };

/** A little theatre: a painted place, two people who walk, act and speak, and a curtain that opens on them. */
export function Stage({ place, them, me = "kid", meDoes, themDoes, speaking, mouth, height = 300, meHere = true, themHere = true, curtain = false, still = false, label, children }: {
  place: PlaceId; them: LookId; me?: LookId; meDoes: Doing; themDoes: Doing; speaking: "me" | "them" | null; mouth?: MouthLine;
  height?: number; meHere?: boolean; themHere?: boolean; curtain?: boolean; still?: boolean; label: string; children?: React.ReactNode;
}) {
  const [width, setWidth] = useState(0);
  const k = width / STAGE_W;
  const [meAt, themAt] = MARKS[place] ?? [104, 252];
  // A new place appears with a soft fade; the people are already standing in it.
  const [shown, setShown] = useState(place);
  const veil = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (place === shown) return;
    Animated.timing(veil, { toValue: 1, duration: 260, useNativeDriver: native }).start(() => {
      setShown(place);
      Animated.timing(veil, { toValue: 0, duration: 420, useNativeDriver: native }).start();
    });
  }, [place]);
  const calm = useCalm();
  // The camera leans in a little towards whoever is speaking.
  const look = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (still || calm) return;
    Animated.timing(look, { toValue: speaking === "me" ? -1 : speaking === "them" ? 1 : 0, duration: 900, easing: Easing.inOut(Easing.cubic), useNativeDriver: native }).start();
  }, [speaking]);
  const riding = shown === "ride";
  const ground = riding ? FLOOR + 48 : FLOOR;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label} style={[s.stage, { height }]} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <View pointerEvents="none" style={{ position: "absolute", left: 0, bottom: -12 * k, width: STAGE_W, height: STAGE_H, transformOrigin: `0px ${STAGE_H}px`, transform: [{ scale: k }] }}>
          <Animated.View style={{ width: STAGE_W, height: STAGE_H, transformOrigin: `${STAGE_W / 2}px ${STAGE_H}px`, transform: [
            { translateX: look.interpolate({ inputRange: [-1, 0, 1], outputRange: [9, 0, -9] }) },
            { scale: look.interpolate({ inputRange: [-1, 0, 1], outputRange: [1.06, 1, 1.06] }) },
          ] }}>
            <PlaceBack place={shown} />
            {/* In the auto, whatever is below its floor is out of sight. */}
            <View style={{ position: "absolute", left: 0, top: 0, width: STAGE_W, height: riding ? 260 : STAGE_H, overflow: "hidden" }}>
              <Actor who={them} x={themHere ? themAt : STAGE_W + 70} floor={ground} facing={riding ? "right" : "left"} {...themDoes} talking={speaking === "them"} mouth={mouth} />
              <Actor who={me} x={meHere ? meAt : -70} floor={ground} facing="right" {...meDoes} talking={speaking === "me"} mouth={mouth} />
            </View>
            <PlaceFront place={shown} />
          </Animated.View>
        </View>
      )}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: "#2A1208", opacity: veil }]} />
      {children}
      {width > 0 && !still && <Curtain open={curtain} width={width} height={height} />}
    </View>
  );
}

/** The striped cloth of a village street play. */
function Curtain({ open, width, height }: { open: boolean; width: number; height: number }) {
  const v = useRef(new Animated.Value(open ? 1 : 0)).current;
  const [gone, setGone] = useState(open);
  useEffect(() => {
    if (open === gone) return;
    if (!open) setGone(false);
    Animated.timing(v, { toValue: open ? 1 : 0, duration: 1100, easing: Easing.inOut(Easing.cubic), useNativeDriver: native }).start(({ finished }) => finished && setGone(open));
  }, [open]);
  if (gone) return null;
  const half = Math.ceil(width / 2) + 2;
  return <>{[-1, 1].map((side) => (
    <Animated.View key={side} pointerEvents="none" style={{ position: "absolute", top: 0, left: side < 0 ? 0 : width - half, width: half, height, transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, side * half] }) }] }}>
      <Svg width={half} height={height} viewBox="0 0 100 160" preserveAspectRatio="none">
        <Rect width={100} height={160} fill="#9E2135" />{[8, 28, 48, 68, 88].map((x) => <Path key={x} d={`M${x} 0Q${x + 5} 80 ${x} 160H${x + 8}Q${x + 12} 80 ${x + 8} 0Z`} fill="#6E1322" />)}
        <Rect y={134} width={100} height={12} fill="#F2A918" /><Rect y={149} width={100} height={4} fill="#F2A918" /><Rect y={0} width={100} height={7} fill="#F2A918" />
      </Svg>
    </Animated.View>
  ))}</>;
}

/** Kili flies beside the learner, beats harder on the move, and loops the loop when the learner is right. */
function Kili({ cheer, busy }: { cheer: number; busy: boolean }) {
  const calm = useCalm();
  const flap = useRef(new Animated.Value(0)).current;
  const drift = useRef(new Animated.Value(0)).current;
  const hop = useRef(new Animated.Value(0)).current;
  const go = (v: Animated.Value, toValue: number, duration: number) => Animated.timing(v, { toValue, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: native });
  useEffect(() => {
    if (calm) return;
    const ms = busy ? 85 : 130; // The push down is quicker than the lift.
    const loop = Animated.loop(Animated.sequence([go(flap, 1, ms), go(flap, 0, ms * 1.4)]));
    loop.start();
    return () => loop.stop();
  }, [busy, calm]);
  useEffect(() => {
    if (calm) return;
    const loop = Animated.loop(Animated.sequence([go(drift, 1, 1300), go(drift, 0, 1700)]));
    loop.start();
    return () => loop.stop();
  }, [calm]);
  useEffect(() => {
    if (!cheer || calm) return;
    hop.setValue(0);
    go(hop, 1, 950).start();
  }, [cheer]);
  const range = (v: Animated.Value, a: number, b: number) => v.interpolate({ inputRange: [0, 1], outputRange: [a, b] });
  const wing = (far: boolean) => (
    <Animated.View style={{ position: "absolute", width: 70, height: 60, transformOrigin: "33px 29px", transform: [{ rotate: far ? "14deg" : "0deg" }, { scaleY: range(flap, 1, -0.75) }] }}>
      <Svg width={70} height={60} viewBox="0 0 70 60"><Path d="M40 30C36 14 24 3 9 1Q12 7 9 9Q14 13 12 16Q18 19 17 22Q24 29 28 32Z" fill={far ? "#3F7A22" : "#5C9E28"} stroke="#2F5F1B" strokeWidth={1} /></Svg>
    </Animated.View>
  );
  return (
    <Animated.View style={{ position: "absolute", left: 146, top: 130, width: 70, height: 60, transform: [
      { translateX: Animated.add(range(drift, -3, 4), hop.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, 20, 0, -20, 0] })) },
      { translateY: Animated.add(Animated.add(range(drift, 3, -6), range(flap, 1.5, -2)), hop.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, -20, -40, -20, 0] })) },
      { rotate: hop.interpolate({ inputRange: [0, 1], outputRange: ["-8deg", "-368deg"] }) },
    ] }}>
      {wing(true)}
      <Svg width={70} height={60} viewBox="0 0 70 60" style={StyleSheet.absoluteFill}>
        <Path d="M24 33L1 45L6 46L3 50L25 41Z" fill="#3F7A22" /><Path d="M22 33C28 24 44 22 52 24L56 33C48 43 32 45 22 38Z" fill="#84C62A" />
        <Path d="M46 28C44 16 53 12 59 15C66 18 65 29 59 32C54 35 48 34 46 28Z" fill="#84C62A" />
        <Path d="M46.5 27Q51 35 58.5 32.5" stroke="#26201D" strokeWidth={2.4} fill="none" strokeLinecap="round" /><Path d="M46 30Q51 38 58 35" stroke="#D9577A" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        <Path d="M62 19Q71 20 67 29Q64 27 62 26Z" fill="#E23B2A" /><Circle cx={57.5} cy={21} r={2.9} fill="#fff" /><Circle cx={58.2} cy={21} r={1.8} fill="#26201D" />
        <Path d="M32 42L29 46M37 42.5L35 47" stroke="#5B3A26" strokeWidth={2} strokeLinecap="round" />
      </Svg>
      {wing(false)}
    </Animated.View>
  );
}

/** The lesson happens on the road: every right answer walks the learner on and lights the next lamp. */
export function Journey({ land, steps, step, wins, misses, doing, guest, guestDoes, speaking = null, mouth, height = 196, pace = 1150, children }: {
  land: PlaceId; steps: number; step: number; wins: number; misses: number; doing: Doing; guest?: LookId; guestDoes?: Doing;
  speaking?: "me" | "them" | null; mouth?: MouthLine; height?: number; pace?: number; children?: React.ReactNode;
}) {
  const [width, setWidth] = useState(0);
  const [walking, setWalking] = useState(false);
  const [hurt, setHurt] = useState(false);
  const road = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!step) return;
    setWalking(true);
    Animated.timing(road, { toValue: -step * GAP, duration: pace, easing: Easing.inOut(Easing.quad), useNativeDriver: native }).start(({ finished }) => finished && setWalking(false));
  }, [step]);
  useEffect(() => {
    if (!misses) return;
    setHurt(true);
    const t = setTimeout(() => setHurt(false), 1500);
    return () => clearTimeout(t);
  }, [misses]);
  const k = width / STAGE_W;
  const lamps = Array.from({ length: steps + 1 }, (_, i) => i).filter((i) => Math.abs(i - step) < 5);
  // Three steps to a lamp; in a race, one long stride.
  return (
    <View>
    <View accessible accessibilityRole="image" accessibilityLabel={`The road through ${land}. ${step} of ${steps} lamps lit.`} style={[s.stage, { height }]} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && <View pointerEvents="none" style={{ position: "absolute", left: 0, bottom: -12 * k, width: STAGE_W, height: STAGE_H, transformOrigin: `0px ${STAGE_H}px`, transform: [{ scale: k }] }}>
        <PlaceBack place={land} />
        <Svg width={STAGE_W} height={STAGE_H} style={{ position: "absolute" }}><Path d="M0 232Q180 224 360 232V300H0Z" fill="#C98D50" /><Path d="M0 250Q180 242 360 250V300H0Z" fill="#B57A40" /></Svg>
        <Animated.View style={{ position: "absolute", left: 0, top: 0, transform: [{ translateX: road }] }}>
          {lamps.map((i) => <RoadLamp key={i} x={142 + i * GAP} lit={i <= step} goal={i === steps} />)}
        </Animated.View>
        {guest && <Actor who={guest} x={278} floor={FLOOR} facing="left" gesture={guestDoes?.gesture ?? "rest"} mood={guestDoes?.mood} prop={guestDoes?.prop} talking={speaking === "them"} mouth={mouth} />}
        <Actor who="kid" x={96} floor={FLOOR} facing="right" gesture={hurt ? "ache" : doing.gesture} mood={hurt ? "worried" : doing.mood} prop={doing.prop} walkInPlace={walking} travel={road} cycle={pace < 600 ? GAP * 2 : GAP / 1.5} talking={speaking === "me"} mouth={mouth} />
        <Kili cheer={wins} busy={walking} />
      </View>}
    </View>
    {children}
    </View>
  );
}
const GAP = 74;
const RoadLamp = ({ x, lit, goal }: { x: number; lit: boolean; goal: boolean }) => (
  <Svg width={50} height={80} viewBox="0 0 50 80" style={{ position: "absolute", left: x - 25, top: 176 }}>
    {lit && <Path d="M25 2a22 22 0 1 0 .1 0Z" fill="#FFD66B" opacity={0.32} />}
    <Path d="M13 78Q25 70 37 78ZM22 74V38H28V74Z" fill={goal ? "#9E2135" : "#8C5F12"} /><Path d="M11 32Q25 46 39 32Q25 28 11 32Z" fill={goal ? "#F2A918" : "#C98D50"} />
    {lit ? <Path d="M25 8Q34 22 25 32Q16 22 25 8Z" fill="#F58A1F" /> : null}{lit ? <Path d="M25 18Q29 25 25 31Q21 25 25 18Z" fill="#FFF1B8" /> : null}
  </Svg>
);

const s = StyleSheet.create({ stage: { width: "100%", overflow: "hidden", borderRadius: 22, backgroundColor: "#2A1208" } });
