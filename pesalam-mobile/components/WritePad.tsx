import React, { useEffect, useMemo, useRef, useState } from "react";
import { AccessibilityInfo, Modal, PanResponder, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G, Path, Text as SvgText } from "react-native-svg";
import { useT } from "./HomeLanguage";
import { playSfx } from "../lib/sfx";
import { finished, follow, penPath, type PenPath } from "../lib/strokes";
import { PALETTE } from "../lib/theme";
import { hasWriting, letters, writingParts, type Point, type Stroke } from "../lib/writing";

export type WritingOutcome = "pass" | "close" | "miss";
type Progress = { stroke: number; at: number };
type Size = { width: number; height: number };
const START: Progress = { stroke: 0, at: 0 };

function Button({ label, onPress, bright = false }: { label: string; onPress: () => void; bright?: boolean }) {
  const t = useT();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[s.btn, bright && s.bright]}>
      <Text style={[s.btnText, bright && { color: PALETTE.white }]}>{t(label)}</Text>
    </Pressable>
  );
}

const line = (points: Stroke) =>
  points.length === 1
    ? `M${points[0].x} ${points[0].y}h0.1`
    : points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");

/** Says which way the pen moves next, for example "down ↓". */
function heading(path: Stroke, at: number) {
  const a = path[at], b = path[Math.min(path.length - 1, at + 8)];
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const across = Math.abs(dx) > Math.abs(dy) * 0.5 ? (dx > 0 ? "right" : "left") : "";
  const along = Math.abs(dy) > Math.abs(dx) * 0.5 ? (dy > 0 ? "down" : "up") : "";
  const arrows: Record<string, string> = {
    right: "→", left: "←", up: "↑", down: "↓",
    "up and right": "↗", "up and left": "↖", "down and right": "↘", "down and left": "↙",
  };
  const words = [along, across].filter(Boolean).join(" and ");
  return words ? `${words} ${arrows[words]}` : "along the arrows";
}

/** The faint letter, the part already written, and where to go next. */
function Letter({ pen, progress, guide }: { pen: PenPath; progress: Progress; guide: boolean }) {
  const current = pen.strokes[progress.stroke];
  const arrows: { p: Point; angle: number }[] = [];
  if (guide && current)
    for (let i = progress.at + 9; i < current.length - 3; i += 14) {
      const a = current[i - 2], b = current[i + 2];
      arrows.push({ p: current[i], angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI });
    }
  const dot = current?.[progress.at];
  const stroke = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <>
      {pen.strokes.map((p, i) => (
        <Path key={i} d={line(p)} {...stroke} stroke={PALETTE.goldBorder} strokeWidth={pen.pen * 1.5} />
      ))}
      {pen.strokes.slice(0, progress.stroke + 1).map((p, i) => {
        const inked = i < progress.stroke ? p : p.slice(0, progress.at + 1);
        return inked.length > 1 || i < progress.stroke
          ? <Path key={i} d={line(inked)} {...stroke} stroke={PALETTE.maroon} strokeWidth={pen.pen} />
          : null;
      })}
      {arrows.map(({ p, angle }, i) => (
        <Path key={i} d="M-5 -7L5 0L-5 7" {...stroke} stroke={PALETTE.indigo} strokeWidth={3.5}
          transform={`translate(${p.x} ${p.y}) rotate(${angle})`} />
      ))}
      {guide && dot && (
        <G>
          <Circle cx={dot.x} cy={dot.y} r={16} fill={PALETTE.leafGreen} stroke={PALETTE.white} strokeWidth={3} />
          <SvgText x={dot.x} y={dot.y + 6} fontSize={17} fontWeight="bold" fill={PALETTE.white} textAnchor="middle">
            {progress.stroke + 1}
          </SvgText>
        </G>
      )}
    </>
  );
}

/**
 * A full page for writing. It sits outside any scrolling screen, so a finger only ever draws.
 * Each letter is traced stroke by stroke in the right direction, then the word is written from memory.
 */
export function WritePad({ text, onHear, onDone }: {
  text: string;
  onHear: () => void;
  onDone: (outcome: WritingOutcome) => void;
}) {
  const t = useT();
  const stages = useMemo(() => [
    ...letters(text).map((part) => ({ part, fromMemory: false })),
    ...writingParts(text).map((part) => ({ part, fromMemory: true })),
  ], [text]);
  const [open, setOpen] = useState(true);
  const [stage, setStage] = useState(0);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });
  const [progress, setProgress] = useState(START);
  const [demo, setDemo] = useState<Progress | null>(null);
  const [ink, setInk] = useState<Stroke[]>([]); // Freehand writing only.
  const [comparing, setComparing] = useState(false);
  const [slips, setSlips] = useState(0);
  const [warning, setWarning] = useState("");
  const outcome = useRef<WritingOutcome>("pass");

  const { part, fromMemory } = stages[stage];
  const pen = useMemo(() => penPath(part, size.width, size.height), [part, size]);
  const model = useMemo(() => penPath(part, 220, 130), [part]);
  const guided = !fromMemory && !!pen;
  const written = guided && progress.stroke >= pen.strokes.length;
  const last = stage + 1 === stages.length;

  // The gesture handlers outlive a render, so they read the latest values from here.
  const spot = useRef(START);
  const finger = useRef<Point | null>(null);
  const wasOn = useRef(false);
  const live = useRef({ begin(_p: Point) {}, move(_p: Point) {}, end() {} });

  function moveTo(next: Progress) {
    spot.current = next;
    setProgress(next);
  }

  function slip(message: string) {
    setSlips((n) => n + 1);
    setWarning(message);
  }

  function strokeDone() {
    const next = spot.current.stroke + 1;
    finger.current = null; // Lift before the next stroke.
    setWarning("");
    moveTo({ stroke: next, at: 0 });
    playSfx(next === pen!.strokes.length ? "win" : "tap");
    if (next === pen!.strokes.length && slips > 4) lower("close");
  }

  live.current = {
    begin(p) {
      if (written || comparing) return;
      setDemo(null);
      if (!guided) return setInk((all) => [...all, [p]]);
      const path = pen.strokes[spot.current.stroke];
      const target = path[spot.current.at];
      if (Math.hypot(p.x - target.x, p.y - target.y) > Math.max(38, pen.reach * 1.5))
        return slip("Put your finger on the green dot.");
      setWarning("");
      finger.current = p;
      wasOn.current = true;
      if (path.length < 3) strokeDone(); // A dot only needs a tap.
    },
    move(p) {
      if (written || comparing) return;
      if (!guided) return setInk((all) => {
        const current = all.at(-1);
        const from = current?.at(-1);
        if (!current || !from || Math.hypot(p.x - from.x, p.y - from.y) < 4) return all;
        return [...all.slice(0, -1), [...current, p]];
      });
      if (!finger.current) return;
      const path = pen.strokes[spot.current.stroke];
      const { at, onPath } = follow(path, spot.current.at, finger.current, p, pen.reach);
      finger.current = p;
      if (at !== spot.current.at) moveTo({ stroke: spot.current.stroke, at });
      if (finished(path, at, pen.reach)) return strokeDone();
      if (wasOn.current && !onPath) slip("Come back to the green dot and follow the arrows.");
      else if (!wasOn.current && onPath) setWarning("");
      wasOn.current = onPath;
    },
    end() {
      const wasWriting = !!finger.current;
      finger.current = null;
      if (wasWriting && guided && !written && finished(pen.strokes[spot.current.stroke], spot.current.at, pen.reach, true)) strokeDone();
    },
  };

  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: ({ nativeEvent: e }) => live.current.begin({ x: e.locationX, y: e.locationY }),
    onPanResponderMove: ({ nativeEvent: e }) => live.current.move({ x: e.locationX, y: e.locationY }),
    onPanResponderRelease: () => live.current.end(),
    onPanResponderTerminate: () => live.current.end(),
  })).current;

  // Show how each new letter is written before asking for it.
  const ready = guided && open;
  useEffect(() => {
    if (!ready) return;
    let current = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((reduced) => { if (current && !reduced && spot.current === START) setDemo(START); })
      .catch(() => {});
    return () => { current = false; };
  }, [stage, ready]);

  const showing = !!demo;
  useEffect(() => {
    if (!showing || !pen) return;
    let now: Progress = START;
    let pause = 18; // Ticks to wait, so the start of each stroke is noticed.
    const timer = setInterval(() => {
      if (pause-- > 0) return;
      if (now.stroke >= pen.strokes.length) return setDemo(null);
      const length = pen.strokes[now.stroke].length;
      if (now.at >= length - 1) { now = { stroke: now.stroke + 1, at: 0 }; pause = 16; }
      else now = { stroke: now.stroke, at: Math.min(length - 1, now.at + 2) };
      setDemo(now);
    }, 24);
    return () => clearInterval(timer);
  }, [showing, pen]);

  function lower(to: WritingOutcome) {
    if (outcome.current !== "miss") outcome.current = to;
  }

  function clear() {
    finger.current = null;
    setDemo(null);
    moveTo(START);
    setInk([]);
    setComparing(false);
    setWarning("");
  }

  function next() {
    if (last) return onDone(outcome.current);
    clear();
    setSlips(0);
    setStage(stage + 1);
  }

  const tip = comparing ? "Look at every loop, line and dot. Does yours match?"
    : written ? "✓ Beautiful! You wrote it the right way."
    : warning ? warning
    : demo ? "Watch how it is written…"
    : !guided ? (fromMemory ? "Now you! Listen, picture it, then write it." : "Copy the letter.")
    : pen.strokes[progress.stroke].length < 3 ? "Tap the green dot to add the dot."
    : `${pen.strokes.length > 1 ? `Stroke ${progress.stroke + 1} of ${pen.strokes.length} · ` : ""}${
        progress.at ? "Keep going" : "Start at the green dot, go"} ${heading(pen.strokes[progress.stroke], progress.at)}`;

  return (
    <View style={s.inline}>
      <Button bright label="✍️ Open the writing page" onPress={() => setOpen(true)} />
      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={s.page}>
          <View style={s.sheet}>
            <View style={s.top}>
              <Pressable accessibilityRole="button" accessibilityLabel="Close writing page" style={s.close} onPress={() => setOpen(false)}>
                <Text style={s.closeText}>✕</Text>
              </Pressable>
              <View style={s.dots}>
                {stages.map((_, i) => <View key={i} style={[s.dot, i < stage && s.dotDone, i === stage && s.dotNow]} />)}
              </View>
            </View>
            <Text style={s.title}>{t(fromMemory ? "🧠 Write it from memory" : `✍️ Write  ${part}`)}</Text>
            {/* Fixed height, so changing words never move the page under a finger. */}
            <View style={s.tipBox}>
              <Text accessibilityLiveRegion="polite" numberOfLines={2} style={[s.tip, written && s.good, !!warning && !written && s.warn]}>{t(tip)}</Text>
            </View>
            <View
              {...pan.panHandlers}
              accessibilityLabel={`Writing area for ${part}`}
              onLayout={({ nativeEvent: { layout } }) => {
                const width = Math.round(layout.width), height = Math.round(layout.height);
                if (width !== size.width || height !== size.height) setSize({ width, height });
              }}
              style={[s.pad, { touchAction: "none", userSelect: "none" } as object, written && s.padGood]}
            >
              <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                <Svg width={size.width} height={size.height}>
                  {guided && <Letter pen={pen} progress={demo ?? progress} guide={!written} />}
                  {ink.map((stroke, i) => (
                    <Path key={i} d={line(stroke)} fill="none" stroke={PALETTE.maroon} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
                  ))}
                </Svg>
              </View>
              {!guided && !fromMemory && <Text pointerEvents="none" style={s.model}>{part}</Text>}
              {fromMemory && comparing && (
                <View pointerEvents="none" style={s.compare}>
                  <Text style={s.compareLabel}>{t("Model")}</Text>
                  {model
                    ? <Svg width={220} height={130}><Letter pen={model} progress={{ stroke: model.strokes.length, at: 0 }} guide={false} /></Svg>
                    : <Text style={s.compareText}>{part}</Text>}
                </View>
              )}
              {fromMemory && !ink.length && <Text pointerEvents="none" style={s.empty}>{t("Write here")}</Text>}
            </View>
            <View style={s.row}>
              {comparing ? <>
                <Button label="Try again" onPress={() => { setSlips(slips + 3); clear(); }} />
                <Button bright label={last ? "Yes! Finish →" : "Yes, it matches →"} onPress={next} />
              </> : written ? <>
                <Button label="Write again" onPress={clear} />
                <Button bright label="Next →" onPress={next} />
              </> : <>
                <Button label="🔊 Hear" onPress={onHear} />
                {guided && <Button label="▶ Show me" onPress={() => { clear(); setDemo(START); }} />}
                <Button label="Clear" onPress={clear} />
                {!guided && <Button bright label="Compare" onPress={() => { if (hasWriting(ink)) setComparing(true); }} />}
              </>}
            </View>
            <View style={s.skipRow}>
              {slips >= 5 && !written && !comparing && (
                <Pressable accessibilityRole="button" onPress={() => { outcome.current = "miss"; next(); }}>
                  <Text style={s.skipText}>{t("Good effort! Practise this one later →")}</Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  inline: { alignItems: "center", marginTop: 12 },
  page: { flex: 1, alignItems: "center", backgroundColor: PALETTE.ivorySoft },
  sheet: { flex: 1, width: "100%", maxWidth: 620, paddingTop: 54, paddingBottom: 14, paddingHorizontal: 12 },
  top: { flexDirection: "row", alignItems: "center", gap: 10 },
  close: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  closeText: { fontSize: 22, fontWeight: "900", color: PALETTE.ink },
  dots: { flex: 1, flexDirection: "row", gap: 5, paddingRight: 12 },
  dot: { flex: 1, height: 8, borderRadius: 8, backgroundColor: PALETTE.goldBorder },
  dotDone: { backgroundColor: PALETTE.leafGreen },
  dotNow: { backgroundColor: PALETTE.gold },
  title: { fontSize: 22, fontWeight: "900", color: PALETTE.maroon, textAlign: "center" },
  tipBox: { height: 50, justifyContent: "center" },
  tip: { fontSize: 16, lineHeight: 21, fontWeight: "800", color: PALETTE.inkMuted, textAlign: "center" },
  good: { color: PALETTE.leafDark },
  warn: { color: PALETTE.maroon },
  pad: {
    flex: 1, overflow: "hidden", borderRadius: 22, backgroundColor: PALETTE.white,
    // A shadow, not a border: a border would shift touch positions away from the drawing.
    shadowColor: PALETTE.bronze, shadowOpacity: 0.6, shadowRadius: 3, elevation: 3,
  },
  padGood: { backgroundColor: PALETTE.leafBg },
  model: { position: "absolute", alignSelf: "center", top: 20, fontSize: 90, color: PALETTE.goldBorder },
  compare: { position: "absolute", top: 8, right: 8, padding: 8, borderRadius: 14, backgroundColor: PALETTE.ivoryMission, alignItems: "center" },
  compareLabel: { fontWeight: "900", color: PALETTE.maroon },
  compareText: { fontSize: 60, color: PALETTE.ink },
  empty: { position: "absolute", alignSelf: "center", top: "46%", fontSize: 18, color: PALETTE.bronze, fontWeight: "700" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center", paddingTop: 14 },
  btn: {
    minHeight: 50, justifyContent: "center", paddingHorizontal: 16, borderRadius: 15,
    backgroundColor: PALETTE.ivoryMission, borderBottomWidth: 4, borderColor: PALETTE.goldDark,
  },
  bright: { backgroundColor: PALETTE.indigo, borderColor: PALETTE.indigoDark },
  btnText: { fontWeight: "900", color: PALETTE.ink, fontSize: 15 },
  skipRow: { height: 40, alignItems: "center", justifyContent: "center" },
  skipText: { color: PALETTE.indigo, fontWeight: "800", textDecorationLine: "underline" },
});
