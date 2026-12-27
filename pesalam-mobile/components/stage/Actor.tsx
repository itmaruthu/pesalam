import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, Platform, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { CAST, POSES, type Gesture, type Look, type LookId, type Mood } from "../../lib/cast";
import { ankleAt, crouchTrack, cycleLength, GAZE, hipDrop, LEAN, LEG_PER_HIP, legAt, LONG_CLOTH, MOVES, planWalk, REACH, TOGETHER, track, TROUSERS, type Gait } from "../../lib/motion";
import { useCalm } from "./useCalm";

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

type Num = Animated.Value | Animated.AnimatedInterpolation<number>;
const ease = Easing.inOut(Easing.sin);
const to = (v: Animated.Value, toValue: number, duration: number, easing = ease) => Animated.timing(v, { toValue, duration, easing, useNativeDriver: native });

/** One sheet of the drawing. Parts that move by themselves are on sheets of their own. */
const Sheet = ({ children }: { children: React.ReactNode }) =>
  <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>{children}</Svg>;

// How far the mouth opens and how wide it is, for each lip shape: closed, open, round, half open.
const LIPS = [[0.12, 0.86], [1, 1], [0.78, 0.56], [0.55, 0.95]];

function Face({ look, mood: nextMood, laughing, talking, mouth, gaze, brows, trail, turned, nod, calm }: {
  look: Look; mood: Mood; laughing: boolean; talking: boolean; mouth?: MouthLine; gaze: [number, number]; brows: Num; turned: Animated.Value; nod: Num; trail: Animated.AnimatedInterpolation<string>; calm: boolean;
}) {
  const [mood, setMood] = useState(nextMood);
  const lids = useRef(new Animated.Value(1)).current;
  const eyeX = useRef(new Animated.Value(gaze[0])).current, eyeY = useRef(new Animated.Value(gaze[1])).current;
  const open = useRef(new Animated.Value(LIPS[0][0])).current, wide = useRef(new Animated.Value(LIPS[0][1])).current;

  // The jaw glides from sound to sound.
  useEffect(() => {
    if (!mouth || !talking) return;
    const move = (shape: number | null) => {
      const [o, w] = LIPS[shape ?? 0] ?? LIPS[0];
      to(open, o, 75).start();
      to(wide, w, 75).start();
    };
    move(mouth.shape);
    return mouth.listen(move);
  }, [mouth, talking]);

  const blink = (shut?: () => void) =>
    to(lids, 0.08, 65).start(() => { shut?.(); to(lids, 1, 120, Easing.out(Easing.quad)).start(); });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      timer = setTimeout(() => { blink(); next(); }, Math.random() < 0.15 ? 330 : 1700 + Math.random() * 3300); // Now and then, twice in a row.
    };
    next();
    return () => clearTimeout(timer);
  }, []);
  // A feeling changes behind a blink, so the face never jumps.
  useEffect(() => { if (nextMood !== mood) blink(() => setMood(nextMood)); }, [nextMood]);

  // Eyes jump and then hold: mostly on the other person, with short glances away. Speakers look away more than listeners.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    // The eyes go first and the head follows.
    const lookAt = (x: number, y: number) => {
      to(eyeX, x, 60).start();
      to(eyeY, y, 60).start();
      Animated.sequence([Animated.delay(70), Animated.spring(turned, { toValue: x < -0.5 ? -1 : 0, speed: 5, bounciness: 2, useNativeDriver: native })]).start();
    };
    const hold = () => { lookAt(gaze[0], gaze[1]); timer = setTimeout(glance, 1500 + Math.random() * (talking ? 1300 : 3000)); };
    const glance = () => { lookAt(-1.9 + Math.random() * 1.9, -1.2 + Math.random() * 2.2); timer = setTimeout(hold, 450 + Math.random() * 800); };
    if (calm) lookAt(gaze[0], gaze[1]); else hold();
    return () => clearTimeout(timer);
  }, [gaze[0], gaze[1], talking, calm]);

  const { skin, hair, hairColor: hc } = look;
  const dark = shade(skin, 0.72), woman = look.wear === "saree" || look.wear === "kurti" || hair === "braid" || hair === "bun";
  const brow = mood === "worried" ? 3 : mood === "surprised" ? -3 : mood === "happy" ? -1.2 : 0;
  const inner = brow > 0 ? 30.5 : 32 + brow; // Worry lifts the inner ends; a smile lifts the whole brow.
  const low = mood === "tired" ? 0.55 : 1, lip = woman ? "#97313A" : "#6B2D22";
  return (
    <>
      {/* Behind the head: a braid swings a moment after the body */}
      <Animated.View style={[at(46, 32), { transform: [{ rotate: trail }] }]}><Sheet>
      {hair === "bun" && <G><Circle cx={40} cy={27} r={12} fill={hc} /><Path d="M32 24Q40 30 47 22" stroke={shade(hc, 0.85)} strokeWidth={1.4} fill="none" /></G>}
      {hair === "braid" && <Path d="M44 26C32 40 38 70 36 104Q35 112 40 112Q45 112 45 102C45 76 50 60 52 44Z" fill={hc} />}
      {look.jasmine && <G fill="#FFFDF4" stroke="#E7DFC4" strokeWidth={0.5}>{[[41, 34], [38, 40], [37, 47], [38, 54], [42, 60]].map(([x, y]) => <Circle key={y} cx={x} cy={y} r={3.6} />)}</G>}
      </Sheet></Animated.View>
      <Sheet>
      <Rect x={54} y={52} width={13} height={15} rx={5} fill={dark} />
      <Circle cx={43} cy={42} r={4.6} fill={skin} /><Circle cx={43} cy={42} r={2.2} fill={dark} opacity={0.5} />
      <Path d="M42 36C42 18 80 18 80 37C80 53 74 63 63 64C51 64 42 54 42 36Z" fill={skin} />
      </Sheet>
      {/* The features slide over the round of the head, so it turns and nods instead of tilting like a card */}
      <Animated.View style={[at(63, 42), { transform: [{ translateX: turned.interpolate({ inputRange: [-1, 0, 1], outputRange: [-4.5, 0, 1.8] }) }, { translateY: nod }] }]}>
      <Sheet>
      <Ellipse cx={51} cy={50} rx={5} ry={3.4} fill="#D9573F" opacity={mood === "happy" ? 0.36 : 0.18} />
      <Ellipse cx={75} cy={50} rx={4} ry={3.2} fill="#D9573F" opacity={mood === "happy" ? 0.36 : 0.18} />
      {look.beard && <Path d="M44 46C46 66 58 72 64 71C72 70 79 60 79 46C74 56 68 55 64 55C56 56 48 55 44 46Z" fill={hc} />}
      {look.wrinkles && <Path d="M46 53Q49 56 48 59M77 53Q75 56 76 58M55 25Q63 23 71 25" stroke={dark} strokeWidth={1.1} fill="none" strokeLinecap="round" />}
      </Sheet>
      <Animated.View style={[at(63, 42), { transform: [{ scaleY: lids }] }]}>
        {laughing && !talking ? (
          <Sheet>{[56, 71].map((x) => <Path key={x} d={`M${x - 4} 42Q${x} 36 ${x + 4} 42`} stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />)}</Sheet>
        ) : <>
          <Sheet>{[56, 71].map((x) => <Ellipse key={x} cx={x} cy={40.5} rx={4.6} ry={(mood === "surprised" ? 5.4 : 4.8) * low} fill="#fff" />)}</Sheet>
          <Animated.View style={[at(63, 42), { transform: [{ translateX: eyeX }, { translateY: eyeY }] }]}>
            <Sheet>{[56, 71].map((x) => <G key={x}><Circle cx={x + 1} cy={40.8} r={2.8 * (low < 1 ? 0.8 : 1)} fill={INK} /><Circle cx={x + 1.9} cy={39.6} r={0.9} fill="#fff" /></G>)}</Sheet>
          </Animated.View>
          <Sheet>{[56, 71].map((x) => <G key={x}>
            {/* A smile pushes the cheeks up under the eyes */}
            {mood === "happy" && <Path d={`M${x - 5.4} 47V43.4Q${x} 41.9 ${x + 5.4} 43.4V47Z`} fill={skin} />}
            {low < 1 && <Path d={`M${x - 5.4} 34H${x + 5.4}V${40.5 - 3.4 * low}Q${x} ${39.5 - 5 * low} ${x - 5.4} ${40.5 - 3.4 * low}Z`} fill={skin} />}
            <Path d={`M${x - 5} ${40.5 - 3.4 * low}Q${x} ${39.5 - 6 * low} ${x + 5} ${40.5 - 3.4 * low}`} stroke={INK} strokeWidth={woman ? 2 : 1.4} fill="none" strokeLinecap="round" />
          </G>)}</Sheet>
        </>}
      </Animated.View>
      <Animated.View style={[at(63, 33), { transform: [{ translateY: brows }] }]}><Sheet>
      <Path d={`M51 ${33.5 + brow}Q55 ${29.5 + brow} 60 ${inner}M67 ${inner}Q72 ${29.5 + brow} 76 ${33.5 + brow}`} stroke={hair === "bun" ? "#B9B0A5" : INK} strokeWidth={woman ? 1.6 : 2.4} fill="none" strokeLinecap="round" />
      </Sheet></Animated.View>
      <Sheet>
      <Path d="M65 41Q69 48 63 49" stroke={dark} strokeWidth={1.7} fill="none" strokeLinecap="round" />
      {woman && look.bindi && <Circle cx={64} cy={31} r={2.1} fill="#A3122B" />}
      {woman && <Circle cx={66.5} cy={48} r={1.1} fill="#F2C14E" />}
      {woman && <Circle cx={43} cy={48.5} r={2.3} fill="#F2C14E" />}
      {look.vibhuti && <Path d="M56 26H71M56 28.8H71" stroke="#F6F1E8" strokeWidth={1.6} strokeLinecap="round" />}
      {look.glasses && <G stroke="#4A3423" strokeWidth={1.5} fill="#ffffff" fillOpacity={0.16}><Circle cx={56} cy={41} r={6.8} /><Circle cx={71} cy={41} r={6.8} /><Path d="M62.8 40.5H64.2M49.2 40L43 38" /></G>}
      {!talking && <Path d={mood === "tired" || mood === "worried" ? "M58 57Q64 54 70 57" : mood === "happy" ? "M55 53Q64 64 72 53Z" : mood === "surprised" ? "M61 55Q64 52 67 55Q67 60 64 60Q61 60 61 55Z" : "M57 55Q64 59 71 55"} fill={mood === "happy" || mood === "surprised" ? "#7A1B24" : "none"} stroke={lip} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" />}
      </Sheet>
      {/* Lips follow the sound */}
      {talking && <Animated.View style={[at(64, 54), { transform: [{ scaleX: wide }, { scaleY: open }] }]}><Sheet>
        <Path d="M55 53.5Q64 51.5 73 53.5Q71.5 65 64 65Q56.5 65 55 53.5Z" fill="#5E121B" stroke={lip} strokeWidth={1.8} strokeLinejoin="round" />
        <Path d="M57.5 53.8Q64 52.6 70.5 53.8L69.5 56.4H58.5Z" fill="#fff" />
        <Ellipse cx={64} cy={62.2} rx={4.2} ry={2} fill="#D8616A" />
      </Sheet></Animated.View>}
      <Sheet>
      {look.moustache && <Path d="M64 50.5C59 49 55 51 51.5 54.5C57 55.5 61 54.8 64 53C67 54.8 71 55.5 76 54.5C73 51 69 49 64 50.5Z" fill={hc} />}
      </Sheet>
      </Animated.View>
      <Sheet>
      {/* Hair in front */}
      {(hair === "bun" || hair === "braid") && <Path d="M41 42C37 14 82 12 81 39C76 28 70 24 66 21C62 28 50 28 41 42Z" fill={hc} />}
      {hair === "short" && <Path d="M41 40C36 10 84 8 81 36C78 30 76 27 73 25C64 29 52 26 47 28C44 31 43 35 41 40Z" fill={hc} />}
      {hair === "boy" && <Path d="M41 42C32 6 92 6 81 36C79 31 77 28 74 27L70 30L67 25L60 31L57 25L49 31C45 33 43 37 41 42ZM60 13Q63 5 70 7Q65 10 66 15Z" fill={hc} />}
      {hair === "bald" && <Path d="M41 42C39 34 40 28 44 26C43 33 44 38 45 43Z" fill={hc} />}
      {hair === "turban" && <G><Path d="M39 33C34 8 88 6 83 32C70 24 53 24 39 33Z" fill="#F7F1E3" /><Path d="M41 29C54 17 70 16 81 26M46 19C58 14 72 18 81 30" stroke="#D8C9A4" strokeWidth={2} fill="none" /></G>}
      {hair === "cap" && <G><Path d="M41 34C38 10 84 10 81 32Z" fill={look.top} /><Path d="M66 31Q86 29 92 35Q80 37 66 35Z" fill={shade(look.top, 0.75)} /></G>}
      </Sheet>
    </>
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
const sum = (...parts: Num[]) => parts.reduce((a, b) => Animated.add(a, b)) as Animated.Value;
/** A 0 to 1 value stretched to any amount. */
const by = (v: Num, amount: number, from = 0) => (v as Animated.Value).interpolate({ inputRange: [0, 1], outputRange: [from, amount] });
const legTracks = (g: Gait) => (["thigh", "knee", "shoe"] as const).map((part) => [0, 0.5].map((offset) => track((p) => legAt(p, g)[part], offset)));
const footTracks = (g: Gait) => [0, 0.5].map((offset) => ({ x: track((p) => ankleAt(p, g).x, offset), y: track((p) => -ankleAt(p, g).up - hipDrop(p), offset) }));
const DROP = track(hipDrop);
const CROUCH = { thigh: crouchTrack("thigh"), knee: crouchTrack("knee"), shoe: crouchTrack("shoe") };
const SWING = track((p) => Math.cos(2 * Math.PI * p)); // 1 when the front leg is forward.
const FREE: Gesture[] = ["rest", "listen", "point", "show", "welcome", "count", "bless", "offer", "take"]; // Hands that can talk too.

/** A person on the stage: walks to x, turns to face the other, acts, breathes, looks, blinks and speaks. */
export function Actor({ who, x, floor, facing, gesture, mood = "calm", prop, talking = false, mouth, walkInPlace = false, travel, cycle, scale = 1, onArrive }: {
  who: LookId; x: number; floor: number; facing: "left" | "right"; gesture: Gesture; mood?: Mood; prop?: string;
  talking?: boolean; mouth?: MouthLine; scale?: number; onArrive?: () => void;
  /** For a road that moves under the walker: its position, and the distance of one step cycle. */
  walkInPlace?: boolean; travel?: Animated.Value; cycle?: number;
}) {
  const look: Look = CAST[who];
  const pose = POSES[gesture], move = MOVES[gesture];
  const long = look.wear === "saree" || look.wear === "veshti";
  const scaled = scale * look.size, stoop = look.stoop ?? 0;
  const calm = useCalm();
  const value = (start: number) => useRef(new Animated.Value(start)).current;
  const place = value(x);
  const was = useRef(x);
  const [stepping, setStepping] = useState(false);
  const [heading, setHeading] = useState(facing);
  const arms = useRef(pose.arms.map((a) => new Animated.Value(a))).current;
  const aimed = useRef(pose.arms);
  const head = value(pose.head), lean = value(LEAN[gesture] ?? 0);
  const turn = value(facing === "left" ? -1 : 1);
  const gait = value(0); // 0 standing, 1 walking.
  const act = value(0); // The gesture's own movement.
  const stress = value(0), tilt = value(0); // Speech: a beat on the strong sounds, and a slow wander between them.
  const breath = value(0), sway = value(0);
  const follow = value(0); // The same movement a moment later, for wrists, hair and cloth.
  const reach = value(REACH[gesture] ?? 0), stance = value(0); // Hips: towards the other person, and from one foot to the other.
  const dip = value(0.4); // Knees give when weight moves.
  const turned = value(0);
  const arrive = useRef(onArrive);
  arrive.current = onArrive;
  const walking = stepping || walkInPlace;
  const natural = long ? LONG_CLOTH : TROUSERS;
  const [walk, setWalk] = useState({ from: x, cycle: cycle ?? cycleLength(natural) * scaled, half: Math.min(natural.half, cycle ? (cycle * 0.3) / scaled : natural.half) });
  const legs = useMemo(() => legTracks({ ...natural, half: walk.half }), [natural, walk.half]);
  const feet = useMemo(() => footTracks({ ...natural, half: walk.half }), [natural, walk.half]);

  useEffect(() => {
    const from = was.current;
    was.current = x;
    if (Math.abs(x - from) < 2) { setHeading(facing); return; }
    if (calm) { place.setValue(x); setHeading(facing); arrive.current?.(); return; }
    setHeading(x > from ? "right" : "left");
    setStepping(true);
    const plan = planWalk(Math.abs(x - from), natural, scaled);
    setWalk({ from, cycle: plan.cycle, half: plan.gait.half });
    const trip = to(place, x, Math.min(2400, plan.cycles * 800));
    trip.start(({ finished }) => {
      if (!finished) return;
      setStepping(false);
      setHeading(facing);
      arrive.current?.();
    });
    return () => trip.stop();
  }, [x, facing]);

  useEffect(() => { to(turn, heading === "left" ? -1 : 1, calm ? 0 : 210).start(); }, [heading]);
  useEffect(() => { to(gait, walking && !calm ? 1 : 0, walking ? 180 : 260).start(); }, [walking, calm]);

  // A big change of pose starts with a small pull the other way, then a quick start and a soft stop.
  // The back moves first, then the shoulder, then the elbow.
  useEffect(() => {
    const target = walking && gesture !== "phone" ? POSES.rest : pose;
    const from = aimed.current;
    aimed.current = target.arms;
    const settle = (v: Animated.Value, toValue: number, speed: number, bounciness: number) => Animated.spring(v, { toValue, speed, bounciness, useNativeDriver: native });
    const anim = Animated.parallel([
      settle(lean, walking ? 0 : LEAN[gesture] ?? 0, 5, 4),
      settle(head, target.head, 6, 5),
      settle(reach, walking ? 0 : REACH[gesture] ?? 0, 4, 3),
      Animated.sequence([to(dip, calm || walking ? 0.4 : 3, 170), settle(dip, 0.4, 3, 0)]),
      ...arms.map((v, i) => {
        const far = target.arms[i] - from[i];
        const go = settle(v, target.arms[i], i % 2 ? 6 : 7, i % 2 ? 8 : 5);
        return Animated.sequence([Animated.delay(i % 2 ? 70 : 0), ...(Math.abs(far) > 30 && !calm ? [to(v, from[i] - Math.sign(far) * 7, 110)] : []), go]);
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [gesture, walking]);

  // The gesture itself: a burst, a rest, another burst.
  useEffect(() => {
    to(act, 0, 140).start();
    to(follow, 0, 200).start();
    if (!move || walking || calm) return;
    let burst: Animated.CompositeAnimation | null = null, wait: ReturnType<typeof setTimeout>;
    // No two bursts are the same size, speed or distance apart.
    const go = () => {
      const size = 0.7 + Math.random() * 0.45, ms = move.ms * (0.88 + Math.random() * 0.3);
      const run = (v: Animated.Value) => Animated.sequence(move.swing.map((to1) => to(v, to1 * size, ms)));
      burst = Animated.parallel([run(act), Animated.sequence([Animated.delay(90), run(follow)])]);
      burst.start(({ finished }) => { if (finished) wait = setTimeout(go, move.rest * (0.5 + Math.random())); });
    };
    wait = setTimeout(go, 480);
    return () => { clearTimeout(wait); burst?.stop(); };
  }, [gesture, walking, calm]);

  // Breathing and shifting weight. Everyone has their own rhythm, so two people never move together.
  useEffect(() => {
    if (calm) return;
    const own = [...who].reduce((n, c) => n + c.charCodeAt(0), 0) % 7;
    const rock = (v: Animated.Value, ms: number) => Animated.loop(Animated.sequence([to(v, 1, ms), to(v, 0, ms * 1.25)]));
    const loops = [rock(breath, 1250 + own * 60), rock(sway, 2300 + own * 210)];
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [calm]);

  // Nobody stands evenly: every few seconds the weight goes over to the other foot, the knees give, and it stays there a while.
  useEffect(() => {
    if (walking || calm) { to(stance, 0, 200).start(); return; }
    let timer: ReturnType<typeof setTimeout>, side = Math.random() < 0.5 ? -1 : 1;
    const shift = () => {
      side = -side;
      Animated.parallel([
        Animated.spring(stance, { toValue: side * (0.5 + Math.random() * 0.5), speed: 2, bounciness: 3, useNativeDriver: native }),
        Animated.sequence([to(dip, 1.8, 320), to(dip, 0.4, 520)]),
      ]).start();
      timer = setTimeout(shift, 2200 + Math.random() * 3200);
    };
    timer = setTimeout(shift, 700 + Math.random() * 1400);
    return () => clearTimeout(timer);
  }, [walking, calm]);

  // Head, brows and hands stress the strong sounds of the voice, never on a fixed beat.
  useEffect(() => {
    if (!talking || !mouth || calm) return;
    let last = 0, before: number | null = null;
    const off = mouth.listen((shape) => {
      const opens = shape === 1 && before !== 1, now = Date.now();
      before = shape;
      if (!opens || now - last < 420 + Math.random() * 380) return;
      last = now;
      Animated.sequence([to(stress, 0.55 + Math.random() * 0.45, 130, Easing.out(Easing.quad)), to(stress, 0, 420)]).start();
      Animated.spring(tilt, { toValue: Math.random() * 2 - 1, speed: 3, bounciness: 3, useNativeDriver: native }).start();
    });
    return () => { off(); to(stress, 0, 200).start(); to(tilt, 0, 450).start(); };
  }, [talking, mouth, calm]);

  const gone = travel ? Animated.multiply(travel, -1 / walk.cycle) : Animated.multiply(Animated.subtract(place, walk.from), (heading === "left" ? -1 : 1) / walk.cycle);
  const phase = Animated.modulo(Animated.add(gone, TOGETHER), 1);
  const walked = (t: { inputRange: number[]; outputRange: number[] }, amount = 1) => Animated.multiply(gait, amount === 1 ? phase.interpolate(t) : Animated.multiply(phase.interpolate(t), amount));
  const hands = talking ? (FREE.includes(gesture) && !prop ? 1 : 0.22) : 0;
  const drop = walked(DROP);
  const hips = sum(reach, by(stance, 4), by(sway, 0.8, -0.8));
  // Movements that go below zero must not lift the feet, so the sinking is kept at zero or more.
  const sink = sum(dip, by(act, move?.dip ?? 0), by(stress, 1.4)).interpolate({ inputRange: [0, 10], outputRange: [0, 10], extrapolate: "clamp" });
  const planted = { thigh: Animated.add(sink.interpolate(CROUCH.thigh), by(hips, LEG_PER_HIP)), knee: sink.interpolate(CROUCH.knee), shoe: Animated.add(sink.interpolate(CROUCH.shoe), by(hips, -LEG_PER_HIP)) };
  const legColor = look.low;

  const arm = (front: boolean) => {
    const sx = front ? 78 : 44, i = front ? 0 : 2;
    const sleeve = look.wear === "saree" ? look.top : look.wear === "coat" ? shade(look.top, 0.93) : shade(look.top, front ? 0.92 : 0.8);
    return (
      <Animated.View pointerEvents="none" style={[at(sx, 74), { transform: [{ rotate: deg(sum(
        arms[i], by(sway, front ? 1.5 : -1.5), walked(SWING, front ? 20 : -20), by(stress, -7 * hands * (front ? 1 : 0.5)),
        by(act, front || move?.both ? (front ? 1 : -1) * (move?.shoulder ?? 0) : 0),
      )) }] }]}>
        <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
          <Path d={`M${sx} 74V102`} stroke={look.skin} strokeWidth={10.5} strokeLinecap="round" />
          <Path d={`M${sx} 74V${look.wear === "coat" ? 101 : 88}`} stroke={sleeve} strokeWidth={13.5} strokeLinecap="round" />
        </Svg>
        <Animated.View style={[at(sx, 102), { transform: [{ rotate: deg(sum(
          arms[i + 1], walked(SWING, front ? 11 : -11), by(gait, -12), by(stress, -24 * hands * (front ? 1 : 0.45)), by(tilt, 9 * hands),
          by(act, front || move?.both ? (front ? 1 : -1) * (move?.elbow ?? 0) : 0),
        )) }] }]}>
          <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFill}>
            <Path d={`M${sx} 102V125`} stroke={look.wear === "coat" ? sleeve : look.skin} strokeWidth={9.5} strokeLinecap="round" />
            {(look.wear === "saree" || look.wear === "kurti") && <Path d={`M${sx - 5} 119H${sx + 5}M${sx - 5} 122.5H${sx + 5}`} stroke="#F2C14E" strokeWidth={2} />}
          </Svg>
          <Animated.View style={[at(sx, 125), { transform: [{ rotate: deg(sum(
            by(sway, front ? 4 : -4, front ? -2 : 2), walked(SWING, front ? 12 : -12), by(stress, -16 * hands), by(tilt, 14 * hands),
            by(follow, (front || move?.both) && !prop ? (front ? 1 : -1) * (move?.wrist ?? 0) : 0),
          )) }] }]}><Sheet>
            <Circle cx={sx} cy={130} r={6.4} fill={look.skin} />
            <Path d={gesture === "point" && front ? `M${sx + 2} 131V142M${sx + 5} 128L${sx + 8} 132` : `M${sx + 5} 127L${sx + 8.5} 132.5M${sx - 3.4} 132L${sx - 3.8} 138M${sx} 133V140M${sx + 3.4} 132L${sx + 3.8} 138.5`} stroke={look.skin} strokeWidth={3.4} strokeLinecap="round" />
          </Sheet></Animated.View>
          {front && prop && !walking && (
            <Animated.View style={{ position: "absolute", left: sx - 15, top: 120, width: 30, height: 30, alignItems: "center", justifyContent: "center", transform: [{ rotate: `${-(pose.arms[0] + pose.arms[1])}deg` }, { scaleX: turn }] }}>
              <Prop kind={prop} />
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    );
  };

  const leg = (front: boolean) => {
    const lx = front ? 68 : 53, color = front ? legColor : shade(legColor, 0.82);
    const [thigh, knee, shoe] = legs.map((part, i) => deg(sum(walked(part[front ? 0 : 1]), [planted.thigh, planted.knee, planted.shoe][i])));
    const shorts = who === "kid"; // Shorts hang over the knee; trousers bend with it.
    const upper = <Sheet><Path d={`M${lx} 118V154`} stroke={color} strokeWidth={15} strokeLinecap="round" /></Sheet>;
    return (
      <Animated.View style={[at(lx, 120), { transform: [{ rotate: thigh }] }]}>
        {!shorts && upper}
        <Animated.View style={[at(lx, 154), { transform: [{ rotate: knee }] }]}>
          <Animated.View style={[at(lx, 188), { transform: [{ rotate: shoe }] }]}><Sheet>
            <Path d={`M${lx - 7} 195Q${lx - 7} 186 ${lx} 186Q${lx + 5} 188 ${lx + 13} 191Q${lx + 15} 195 ${lx + 12} 196H${lx - 6}Z`} fill={who === "kid" ? "#F7F1E3" : "#3A2618"} stroke="#00000030" />
          </Sheet></Animated.View>
          <Sheet>
            {shorts && <Path d={`M${lx} 154V186`} stroke={shade(look.skin, 0.72)} strokeWidth={12} strokeLinecap="round" />}
            <Path d={`M${lx} 154V186`} stroke={shorts ? look.skin : color} strokeWidth={shorts ? 9.6 : 13} strokeLinecap="round" />
          </Sheet>
        </Animated.View>
        {shorts && upper}
      </Animated.View>
    );
  };

  return (
    <Animated.View pointerEvents="none" accessible={false}
      style={{ position: "absolute", left: -W / 2, top: floor - H + 4, width: W, height: H, transform: [{ translateX: place }] }}>
      <Animated.View style={{ width: W, height: H, transformOrigin: `${W / 2}px ${H - 4}px`, transform: [{ scaleX: Animated.multiply(turn, scaled) }, { scaleY: scaled }] }}>
        <Sheet><Ellipse cx={60} cy={195} rx={34} ry={5} fill="#000" opacity={0.2} /></Sheet>
        <Animated.View style={{ width: W, height: H, transform: [{ translateX: hips }, { translateY: sum(drop, sink) }] }}>
          {long ? (
            <>
              {feet.map((foot, i) => (
                <Animated.View key={i} style={[at(60, 192), { transform: [{ translateX: sum(walked(foot.x), by(hips, -1)) }, { translateY: sum(walked(foot.y), by(sink, -1)) }] }]}><Sheet>
                  <Path d={i ? "M50 190Q48 197 56 197H64Q62 190 58 189Z" : "M66 190Q65 197 72 197H80Q78 190 74 189Z"} fill={i ? shade(look.skin, 0.86) : look.skin} />
                </Sheet></Animated.View>
              ))}
              <Animated.View style={[at(60, 118), { transform: [{ skewX: deg(sum(walked(SWING, -4), by(hips, -LEG_PER_HIP), by(follow, 1.5), by(tilt, 1.2))) }, { scaleY: by(sink, 1 - 1 / 72, 1) }] }]}><Sheet>
                <Path d="M41 112Q60 120 80 112Q88 150 88 189Q60 196 33 189Q34 150 41 112Z" fill={legColor} />
                <Path d="M33 184Q60 191 88 184" stroke={look.trim} strokeWidth={5.5} fill="none" />
                <Path d={look.wear === "saree" ? "M58 118Q56 150 54 188M64 118Q64 150 63 189M70 118Q72 150 72 188" : "M66 116Q70 150 74 188M52 120Q48 150 46 187"} stroke={shade(legColor, 0.8)} strokeWidth={1.8} fill="none" />
              </Sheet></Animated.View>
            </>
          ) : <>{leg(false)}{leg(true)}</>}
          <Animated.View style={[at(60, 122), { transform: [
            { rotate: deg(sum(lean, by(sway, stoop + 0.9, stoop - 0.9), by(gait, 4), by(hips, -0.45), by(stress, 2.2), by(tilt, 1.8), by(act, move?.body ?? 0))) },
            { scaleX: by(breath, 1.012, 1) }, { scaleY: by(breath, 1.022, 1) },
          ] }]}>
            {arm(false)}
            <View style={at(60, 122)}><Torso look={look} /></View>
            <Animated.View style={[at(60, 62), { transform: [
              { translateY: by(breath, -0.7) },
              { rotate: deg(sum(head, by(sway, -1.2, 1.2), by(hips, 0.5), by(turned, 3), by(stress, 4), by(tilt, 4), by(act, move?.head ?? 0), walked(SWING, 1.2))) },
            ] }]}>
              <Face look={look} mood={mood} laughing={gesture === "laugh"} talking={talking} mouth={mouth} calm={calm}
                gaze={walking || talking ? [0.4, 0] : GAZE[gesture] ?? [0.4, 0]} brows={by(stress, -2.4)} turned={turned} nod={sum(by(stress, 2), by(act, (move?.head ?? 0) * 0.32))}
                trail={deg(sum(by(sway, 2.5, -2.5), by(tilt, -5), by(hips, 0.9), by(follow, -(move?.head ?? 0) * 0.8), by(gait, 6), walked(SWING, 5)))} />
            </Animated.View>
            {arm(true)}
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

const s = StyleSheet.create({ prop: { fontSize: 22, lineHeight: 28, textAlign: "center" } });
