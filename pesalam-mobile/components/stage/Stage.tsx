import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Image, Platform, StyleSheet, View } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import type { Gesture, LookId, Mood } from "../../lib/cast";
import { Actor, type MouthLine } from "./Actor";
import { FLOOR, PlaceBack, PlaceFront, STAGE_H, STAGE_W, type PlaceId } from "./Places";

const native = Platform.OS !== "web";
const kili = require("../../assets/kili.webp");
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
  // The camera leans in a little towards whoever is speaking.
  const look = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (still) return;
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

/** Kili flaps in place beside the learner, and hops when the learner is right. */
function Kili({ cheer }: { cheer: number }) {
  const bob = useRef(new Animated.Value(0)).current;
  const hop = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const go = (toValue: number) => Animated.timing(bob, { toValue, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: native });
    const loop = Animated.loop(Animated.sequence([go(1), go(0)]));
    loop.start();
    return () => loop.stop();
  }, [bob]);
  useEffect(() => {
    if (!cheer) return;
    hop.setValue(0);
    Animated.timing(hop, { toValue: 1, duration: 800, easing: Easing.out(Easing.quad), useNativeDriver: native }).start();
  }, [cheer]);
  return (
    <Animated.View style={{ position: "absolute", left: 158, top: 142, transform: [
      { translateY: Animated.add(bob.interpolate({ inputRange: [0, 1], outputRange: [0, -9] }), hop.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, -34, 0] })) },
      { rotate: hop.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] }) },
    ] }}>
      <Image source={kili} style={{ width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: "#F2A918" }} />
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
        <Actor who="kid" x={96} floor={FLOOR} facing="right" gesture={hurt ? "ache" : doing.gesture} mood={hurt ? "worried" : doing.mood} prop={doing.prop} walkInPlace={walking} talking={speaking === "me"} mouth={mouth} />
        <Kili cheer={wins} />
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
