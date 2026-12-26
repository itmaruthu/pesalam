import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { CAST, POSES, type Gesture, type Look, type LookId, type Mood } from "../../lib/cast";

const native = Platform.OS !== "web";
const W = 120, H = 200; // One body: feet at y 196, middle at x 60.
const INK = "#2A1A12";

/** Carries the voice to the lips without redrawing the rest of the scene. */
export class MouthLine {
  shape: number | null = null;
  private ears = new Set<(shape: number | null) => void>();
  set(shape: number | null) {
    if (shape === this.shape) return;
    this.shape = shape;
    this.ears.forEach((tell) => tell(shape));
  }
  listen(tell: (shape: number | null) => void) {
    this.ears.add(tell);
    return () => void this.ears.delete(tell);
  }
}

const shade = (hex: string, by: number) =>
  "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * by))).toString(16).padStart(2, "0")).join("");

function Face({ look, mood, mouth }: { look: Look; mood: Mood; mouth?: MouthLine }) {
  const [shape, setShape] = useState<number | null>(null);
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    setShape(mouth?.shape ?? null);
    return mouth?.listen(setShape);
  }, [mouth]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const next = (shut: boolean) => {
      setBlink(shut);
      timer = setTimeout(() => next(!shut), shut ? 120 : 1800 + Math.random() * 3200);
    };
    next(false);
    return () => clearTimeout(timer);
  }, []);
  const { skin, hair, hairColor: hc } = look;
  const dark = shade(skin, 0.72), woman = look.wear === "saree" || look.wear === "kurti" || hair === "braid" || hair === "bun";
  const talking = shape !== null;
  const brow = mood === "worried" ? 3 : mood === "surprised" ? -3 : mood === "happy" ? -1 : 0;
  const low = mood === "tired" ? 0.55 : 1;
  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {/* Behind the head */}
      {hair === "bun" && <G><Circle cx={40} cy={27} r={12} fill={hc} /><Path d="M32 24Q40 30 47 22" stroke={shade(hc, 0.85)} strokeWidth={1.4} fill="none" /></G>}
      {hair === "braid" && <Path d="M44 26C32 40 38 70 36 104Q35 112 40 112Q45 112 45 102C45 76 50 60 52 44Z" fill={hc} />}
      {look.jasmine && <G fill="#FFFDF4" stroke="#E7DFC4" strokeWidth={0.5}>{[[41, 34], [38, 40], [37, 47], [38, 54], [42, 60]].map(([x, y]) => <Circle key={y} cx={x} cy={y} r={3.6} />)}</G>}
      <Rect x={54} y={52} width={13} height={15} rx={5} fill={dark} />
      <Circle cx={43} cy={42} r={4.6} fill={skin} /><Circle cx={43} cy={42} r={2.2} fill={dark} opacity={0.5} />
      <Path d="M42 36C42 18 80 18 80 37C80 53 74 63 63 64C51 64 42 54 42 36Z" fill={skin} />
      <Ellipse cx={51} cy={50} rx={5} ry={3.4} fill="#D9573F" opacity={mood === "happy" ? 0.36 : 0.18} />
      <Ellipse cx={75} cy={50} rx={4} ry={3.2} fill="#D9573F" opacity={mood === "happy" ? 0.36 : 0.18} />
      {look.beard && <Path d="M44 46C46 66 58 72 64 71C72 70 79 60 79 46C74 56 68 55 64 55C56 56 48 55 44 46Z" fill={hc} />}
      {look.wrinkles && <Path d="M46 53Q49 56 48 59M77 53Q75 56 76 58M55 25Q63 23 71 25" stroke={dark} strokeWidth={1.1} fill="none" strokeLinecap="round" />}
      {/* Eyes look towards the other person */}
      {[56, 71].map((x) => blink ? (
        <Path key={x} d={`M${x - 4} 41Q${x} 44 ${x + 4} 41`} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      ) : mood === "happy" && !talking ? (
        <Path key={x} d={`M${x - 4} 42Q${x} 36 ${x + 4} 42`} stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      ) : (
        <G key={x}>
          <Ellipse cx={x} cy={40.5} rx={4.4} ry={4.8 * low} fill="#fff" />
          <Circle cx={x + 1.3} cy={40.8} r={2.9 * (low < 1 ? 0.85 : 1)} fill={INK} /><Circle cx={x + 2.2} cy={39.5} r={0.9} fill="#fff" />
          <Path d={`M${x - 5} ${40.5 - 3.4 * low}Q${x} ${39.5 - 6 * low} ${x + 5} ${40.5 - 3.4 * low}`} stroke={INK} strokeWidth={woman ? 2 : 1.4} fill="none" strokeLinecap="round" />
        </G>
      ))}
      <Path d={`M51 ${33 + brow}Q56 ${30 + brow - (brow > 0 ? 2 : 0)} 60 ${33 - (brow > 0 ? 2 : 0)}M67 ${33 - (brow > 0 ? 2 : 0)}Q72 ${30 + brow - (brow > 0 ? 2 : 0)} 76 ${33 + brow}`} stroke={hair === "bun" ? "#B9B0A5" : INK} strokeWidth={woman ? 1.6 : 2.4} fill="none" strokeLinecap="round" />
      <Path d="M65 41Q69 48 63 49" stroke={dark} strokeWidth={1.7} fill="none" strokeLinecap="round" />
      {woman && look.bindi && <Circle cx={64} cy={31} r={2.1} fill="#A3122B" />}
      {woman && <Circle cx={66.5} cy={48} r={1.1} fill="#F2C14E" />}
      {woman && <Circle cx={43} cy={48.5} r={2.3} fill="#F2C14E" />}
      {look.vibhuti && <Path d="M56 26H71M56 28.8H71" stroke="#F6F1E8" strokeWidth={1.6} strokeLinecap="round" />}
      {look.glasses && <G stroke="#4A3423" strokeWidth={1.5} fill="#ffffff" fillOpacity={0.16}><Circle cx={56} cy={41} r={6.8} /><Circle cx={71} cy={41} r={6.8} /><Path d="M62.8 40.5H64.2M49.2 40L43 38" /></G>}
      {/* Lips follow the sound */}
      {!talking || shape === 0 ? (
        <Path d={mood === "tired" || mood === "worried" ? "M58 57Q64 54 70 57" : mood === "happy" ? "M55 53Q64 64 72 53Z" : "M57 55Q64 59 71 55"} fill={mood === "happy" ? "#7A1B24" : "none"} stroke={woman ? "#97313A" : "#6B2D22"} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" />
      ) : shape === 2 ? (
        <Ellipse cx={64} cy={56.5} rx={4} ry={4.8} fill="#5E121B" stroke={woman ? "#97313A" : "#6B2D22"} strokeWidth={1.6} />
      ) : (
        <G>
          <Path d={shape === 1 ? "M55.5 53Q64 51 72.5 53Q71 65 64 65Q57 65 55.5 53Z" : "M54.5 53.5Q64 52 73 53.5Q70 61 64 61Q58 61 54.5 53.5Z"} fill="#5E121B" stroke={woman ? "#97313A" : "#6B2D22"} strokeWidth={1.6} />
          <Path d="M57.5 53.6Q64 52.6 70.5 53.6L69.5 56H58.5Z" fill="#fff" />
          {shape === 1 && <Ellipse cx={64} cy={62.4} rx={4} ry={2} fill="#D8616A" />}
        </G>
      )}
      {look.moustache && <Path d="M64 50.5C59 49 55 51 51.5 54.5C57 55.5 61 54.8 64 53C67 54.8 71 55.5 76 54.5C73 51 69 49 64 50.5Z" fill={hc} />}
      {/* Hair in front */}
      {(hair === "bun" || hair === "braid") && <Path d="M41 42C37 14 82 12 81 39C76 28 70 24 66 21C62 28 50 28 41 42Z" fill={hc} />}
      {hair === "short" && <Path d="M41 40C36 10 84 8 81 36C78 30 76 27 73 25C64 29 52 26 47 28C44 31 43 35 41 40Z" fill={hc} />}
      {hair === "boy" && <Path d="M41 42C32 6 92 6 81 36C79 31 77 28 74 27L70 30L67 25L60 31L57 25L49 31C45 33 43 37 41 42ZM60 13Q63 5 70 7Q65 10 66 15Z" fill={hc} />}
      {hair === "bald" && <Path d="M41 42C39 34 40 28 44 26C43 33 44 38 45 43Z" fill={hc} />}
      {hair === "turban" && <G><Path d="M39 33C34 8 88 6 83 32C70 24 53 24 39 33Z" fill="#F7F1E3" /><Path d="M41 29C54 17 70 16 81 26M46 19C58 14 72 18 81 30" stroke="#D8C9A4" strokeWidth={2} fill="none" /></G>}
      {hair === "cap" && <G><Path d="M41 34C38 10 84 10 81 32Z" fill={look.top} /><Path d="M66 31Q86 29 92 35Q80 37 66 35Z" fill={shade(look.top, 0.75)} /></G>}
    </Svg>
  );
}

function Torso({ look }: { look: Look }) {
  const { top, trim, wear, skin } = look;
  const dark = shade(top, 0.82);
  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {look.bag && <Path d="M34 74Q28 76 28 88V112Q28 120 37 120H50V74Z" fill={look.bag} />}
      {wear === "saree" ? <G>
        <Path d="M43 68Q60 60 78 68Q83 88 78 116Q60 122 42 116Q38 88 43 68Z" fill={skin} />
        <Path d="M43 68Q60 62 78 68Q82 80 79 94Q60 99 41 94Q39 80 43 68Z" fill={top} />
        <Path d="M42 66Q50 62 54 64Q64 90 80 104L79 122Q58 124 41 118Q40 104 46 98Q58 96 42 66Z" fill={look.low} />
        <Path d="M54 64Q64 90 80 104" stroke={trim} strokeWidth={4} fill="none" />
        <Path d="M46 72Q55 94 72 108M43 100Q56 110 74 113" stroke={shade(look.low, 0.78)} strokeWidth={1.4} fill="none" />
        <Path d="M55 63Q62 72 70 64" stroke="#F2C14E" strokeWidth={2.2} fill="none" />
      </G> : <G>
        <Path d={wear === "kurti" || wear === "coat" ? "M42 68Q60 60 79 68Q83 96 86 142Q60 149 35 142Q38 96 42 68Z" : "M41 69Q60 60 80 69Q84 94 80 122Q60 127 41 122Q37 94 41 69Z"} fill={top} />
        <Path d="M53 64Q60 73 68 64" stroke={wear === "coat" ? "#AFC0CF" : trim} strokeWidth={3} fill="none" />
        {wear === "shirt" && <Path d="M61 71V122" stroke={dark} strokeWidth={1.6} />}
        {wear === "shirt" && look.bag && <Path d="M47 66L45 116" stroke={shade(look.bag, 0.8)} strokeWidth={5} />}
        {wear === "veshti" && <Path d="M61 71V96M66 78H75V87H66Z" stroke={dark} strokeWidth={1.4} fill="none" />}
        {wear === "kurti" && <G><Path d="M36 138Q60 146 85 138" stroke={trim} strokeWidth={4} fill="none" /><Path d="M61 72V100" stroke={trim} strokeWidth={3} strokeDasharray="1 5" strokeLinecap="round" /><Path d="M47 65Q42 90 38 120" stroke={trim} strokeWidth={6} fill="none" opacity={0.8} /></G>}
        {wear === "coat" && <G><Path d="M61 70V144" stroke="#BCCBD8" strokeWidth={1.6} /><Path d="M50 65Q48 88 58 92M71 65Q74 82 68 88" stroke="#42566B" strokeWidth={2.4} fill="none" /><Circle cx={59} cy={94} r={3.6} fill="#8FA3B5" /></G>}
        <Path d={wear === "kurti" || wear === "coat" ? "" : "M41 118Q60 124 80 118"} stroke={dark} strokeWidth={2} fill="none" />
      </G>}
      {look.towel && <Path d="M42 67Q48 62 54 64L51 104H40Z" fill={look.towel} stroke="#00000022" strokeWidth={1} />}
    </Svg>
  );
}

/** Things people hold. A brass tumbler is drawn; the rest are familiar signs. */
function Prop({ kind }: { kind: string }) {
  if (kind !== "tumbler") return <Text style={s.prop}>{kind}</Text>;
  return <Svg width={26} height={28} viewBox="0 0 26 28"><Path d="M4 4H22L19.5 25H6.5Z" fill="#D9A035" stroke="#8C5F12" strokeWidth={1.6} /><Rect x={2.5} y={2} width={21} height={4.4} rx={2.2} fill="#F0C467" stroke="#8C5F12" strokeWidth={1.2} /><Path d="M8 8L9 22" stroke="#FFE6A8" strokeWidth={2} /></Svg>;
}

const deg = (v: { interpolate: (c: { inputRange: number[]; outputRange: string[] }) => Animated.AnimatedInterpolation<string> }) =>
  v.interpolate({ inputRange: [-360, 360], outputRange: ["-360deg", "360deg"] });
const at = (x: number, y: number) => ({ position: "absolute" as const, width: W, height: H, transformOrigin: `${x}px ${y}px` });
const mid = (a: number) => [0, a, 0, -a, 0];
const TURN = [0, 0.25, 0.5, 0.75, 1];

/** A person on the stage: walks to x, turns to face the other, acts, breathes, blinks and speaks. */
export function Actor({ who, x, floor, facing, gesture, mood = "calm", prop, talking = false, mouth, walkInPlace = false, scale = 1, onArrive }: {
  who: LookId; x: number; floor: number; facing: "left" | "right"; gesture: Gesture; mood?: Mood; prop?: string;
  talking?: boolean; mouth?: MouthLine; walkInPlace?: boolean; scale?: number; onArrive?: () => void;
}) {
  const look: Look = CAST[who];
  const pose = POSES[gesture];
  const place = useRef(new Animated.Value(x)).current;
  const was = useRef(x);
  const [stepping, setStepping] = useState(false);
  const [heading, setHeading] = useState(facing);
  const arms = useRef(pose.arms.map((a) => new Animated.Value(a))).current;
  const head = useRef(new Animated.Value(pose.head)).current;
  const stride = useRef(new Animated.Value(0)).current;
  const beat = useRef(new Animated.Value(0)).current;
  const breath = useRef(new Animated.Value(0)).current;
  const arrive = useRef(onArrive);
  arrive.current = onArrive;
  const walking = stepping || walkInPlace;

  useEffect(() => {
    const from = was.current;
    was.current = x;
    if (Math.abs(x - from) < 2) { setHeading(facing); return; }
    setHeading(x > from ? "right" : "left");
    setStepping(true);
    const move = Animated.timing(place, { toValue: x, duration: Math.abs(x - from) * 13, easing: Easing.inOut(Easing.quad), useNativeDriver: native });
    move.start(({ finished }) => {
      if (!finished) return;
      setStepping(false);
      setHeading(facing);
      arrive.current?.();
    });
    return () => move.stop();
  }, [x, facing]);

  useEffect(() => {
    if (!walking) { stride.setValue(0); return; }
    const loop = Animated.loop(Animated.timing(stride, { toValue: 1, duration: 720, easing: Easing.linear, useNativeDriver: native }));
    loop.start();
    return () => loop.stop();
  }, [walking]);

  // Arms settle like real ones: a quick start and a soft stop, the elbow a moment behind the shoulder.
  useEffect(() => {
    const target = walking && gesture !== "phone" ? POSES.rest : pose;
    const anim = Animated.parallel([
      ...arms.map((v, i) => Animated.sequence([
        Animated.delay(i % 2 ? 70 : 0),
        Animated.spring(v, { toValue: target.arms[i], speed: 7, bounciness: 7, useNativeDriver: native }),
      ])),
      Animated.spring(head, { toValue: target.head, speed: 6, bounciness: 5, useNativeDriver: native }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [gesture, walking]);

  useEffect(() => {
    const swing = (v: Animated.Value, ms: number) => Animated.loop(Animated.sequence([1, 0].map((toValue) =>
      Animated.timing(v, { toValue, duration: ms, easing: Easing.inOut(Easing.sin), useNativeDriver: native }))));
    const loops = [swing(breath, 1500 + look.size * 300), swing(beat, talking ? 330 : 520)];
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [talking]);

  const scaled = scale * look.size;
  const hand = pose.loop === "hand" ? 16 : talking && pose.loop !== "shake" ? 9 : 2;
  const lean = pose.loop === "nod" || talking ? 4 : pose.loop === "shake" ? 5 : 1;
  const bend = (v: Animated.Value, by: number, swing: number) =>
    deg(Animated.add(Animated.add(v, beat.interpolate({ inputRange: [0, 1], outputRange: [-by / 2, by / 2] })), stride.interpolate({ inputRange: TURN, outputRange: mid(swing) })));
  const jump = pose.loop === "bounce" ? -5 : 0;
  const long = look.wear === "saree" || look.wear === "veshti";
  const legColor = look.low;

  const arm = (front: boolean) => {
    const sx = front ? 78 : 44, i = front ? 0 : 2;
    const sleeve = look.wear === "saree" ? look.top : look.wear === "coat" ? shade(look.top, 0.93) : shade(look.top, front ? 0.92 : 0.8);
    return (
      <Animated.View pointerEvents="none" style={[at(sx, 74), { transform: [{ rotate: bend(arms[i], 2, front ? 22 : -22) }] }]}>
        <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
          <Path d={`M${sx} 74V102`} stroke={look.skin} strokeWidth={10.5} strokeLinecap="round" />
          <Path d={`M${sx} 74V${look.wear === "coat" ? 101 : 88}`} stroke={sleeve} strokeWidth={13.5} strokeLinecap="round" />
        </Svg>
        <Animated.View style={[at(sx, 102), { transform: [{ rotate: bend(arms[i + 1], front ? hand : hand / 2, front ? -8 : 8) }] }]}>
          <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
            <Path d={`M${sx} 102V125`} stroke={look.wear === "coat" ? sleeve : look.skin} strokeWidth={9.5} strokeLinecap="round" />
            {(look.wear === "saree" || look.wear === "kurti") && <Path d={`M${sx - 5} 119H${sx + 5}M${sx - 5} 122.5H${sx + 5}`} stroke="#F2C14E" strokeWidth={2} />}
            <Circle cx={sx} cy={130} r={6.6} fill={look.skin} />
            <Path d={`M${sx + 5} 127L${sx + 8} 133M${sx - 3} 134V138M${sx + 1} 135V139`} stroke={look.skin} strokeWidth={3.6} strokeLinecap="round" />
          </Svg>
          {front && prop && !walking && (
            <View style={{ position: "absolute", left: sx - 15, top: 120, width: 30, height: 30, alignItems: "center", justifyContent: "center", transform: [{ rotate: `${-(pose.arms[0] + pose.arms[1])}deg` }, { scaleX: heading === "left" ? -1 : 1 }] }}>
              <Prop kind={prop} />
            </View>
          )}
        </Animated.View>
      </Animated.View>
    );
  };

  const leg = (front: boolean) => {
    const lx = front ? 68 : 53, sign = front ? 1 : -1, color = front ? legColor : shade(legColor, 0.82);
    const thigh = stride.interpolate({ inputRange: TURN, outputRange: ["0deg", `${-26 * sign}deg`, "0deg", `${26 * sign}deg`, "0deg"] });
    const knee = stride.interpolate({ inputRange: TURN, outputRange: front ? ["26deg", "4deg", "2deg", "14deg", "26deg"] : ["2deg", "14deg", "26deg", "4deg", "2deg"] });
    return (
      <Animated.View style={[at(lx, 120), walking && { transform: [{ rotate: thigh }] }]}>
        <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}><Path d={`M${lx} 118V154`} stroke={color} strokeWidth={15} strokeLinecap="round" /></Svg>
        <Animated.View style={[at(lx, 154), walking && { transform: [{ rotate: knee }] }]}>
          <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <Path d={`M${lx} 154V186`} stroke={who === "kid" ? look.skin : color} strokeWidth={who === "kid" ? 10 : 13} strokeLinecap="round" />
            <Path d={`M${lx - 7} 195Q${lx - 7} 186 ${lx} 186Q${lx + 5} 188 ${lx + 13} 191Q${lx + 15} 195 ${lx + 12} 196H${lx - 6}Z`} fill={who === "kid" ? "#F7F1E3" : "#3A2618"} stroke="#00000030" />
          </Svg>
        </Animated.View>
      </Animated.View>
    );
  };

  return (
    <Animated.View pointerEvents="none" accessible={false}
      style={{ position: "absolute", left: -W / 2, top: floor - H + 4, width: W, height: H, transform: [{ translateX: place }] }}>
      <View style={{ width: W, height: H, transformOrigin: `${W / 2}px ${H - 4}px`, transform: [{ scaleX: heading === "left" ? -scaled : scaled }, { scaleY: scaled }] }}>
        <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}><Ellipse cx={60} cy={195} rx={34} ry={5} fill="#000" opacity={0.2} /></Svg>
        <Animated.View style={{ width: W, height: H, transform: [
          { translateY: Animated.add(stride.interpolate({ inputRange: TURN, outputRange: [0, -3, 0, -3, 0] }), beat.interpolate({ inputRange: [0, 1], outputRange: [0, jump] })) },
        ] }}>
          {long ? (
            <Animated.View style={[at(60, 118), { transform: [{ skewX: stride.interpolate({ inputRange: TURN, outputRange: ["0deg", "5deg", "0deg", "-5deg", "0deg"] }) }] }]}>
              <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
                <Path d="M50 190Q48 197 56 197H64Q62 190 58 189ZM66 190Q65 197 72 197H80Q78 190 74 189Z" fill={look.skin} />
                <Path d="M41 112Q60 120 80 112Q88 150 88 189Q60 196 33 189Q34 150 41 112Z" fill={legColor} />
                <Path d="M33 184Q60 191 88 184" stroke={look.trim} strokeWidth={5.5} fill="none" />
                <Path d={look.wear === "saree" ? "M58 118Q56 150 54 188M64 118Q64 150 63 189M70 118Q72 150 72 188" : "M66 116Q70 150 74 188M52 120Q48 150 46 187"} stroke={shade(legColor, 0.8)} strokeWidth={1.8} fill="none" />
              </Svg>
            </Animated.View>
          ) : <>{leg(false)}{leg(true)}</>}
          <Animated.View style={[at(60, 122), { transform: [{ rotate: `${look.stoop ?? 0}deg` }, { scaleY: breath.interpolate({ inputRange: [0, 1], outputRange: [1, 1.018] }) }] }]}>
            {arm(false)}
            <View style={at(60, 122)}><Torso look={look} /></View>
            <Animated.View style={[at(60, 62), { transform: [
              { rotate: deg(Animated.add(head, beat.interpolate({ inputRange: [0, 1], outputRange: [-lean / 2, lean / 2] }))) },
            ] }]}>
              <Face look={look} mood={mood} mouth={talking ? mouth : undefined} />
            </Animated.View>
            {arm(true)}
          </Animated.View>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const s = StyleSheet.create({ prop: { fontSize: 22, lineHeight: 28, textAlign: "center" } });
