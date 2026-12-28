import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { useCalm } from "./stage/useCalm";

export type Pulli = { x: number; y: number };
const AnimatedPath = Animated.createAnimatedComponent(Path);
const FLOUR = "#FFFDF6";
const LOOP = 43; // How far the line swings out around each stop.
const LONG = 280; // Just longer than any one strand, so a dash of this length hides it and starts to show at once.

/** One strand from beside this stop to the other side of the next, so two of them cross halfway. */
const strand = (a: Pulli, b: Pulli, side: 1 | -1) => {
  const bend = (b.y - a.y) * 0.5;
  return `M${a.x + side * LOOP} ${a.y} C${a.x + side * LOOP} ${a.y + bend} ${b.x - side * LOOP} ${b.y - bend} ${b.x - side * LOOP} ${b.y}`;
};
const cap = (p: Pulli, sweep: 0 | 1) => `M${p.x - LOOP} ${p.y} A${LOOP} ${LOOP} 0 0 ${sweep} ${p.x + LOOP} ${p.y}`;

/**
 * The kolam drawn at a Tamil doorway: one white line looping around dots (pulli). Each lesson is a dot.
 * The line is bright as far as the learner has come and faint ahead, and the newest stretch draws itself once.
 */
export function KolamPath({ stops, reached }: { stops: Pulli[]; /** Stops the line has arrived at. */ reached: number }) {
  const calm = useCalm();
  const draw = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (calm) { draw.setValue(1); return; }
    draw.setValue(0);
    const go = Animated.timing(draw, { toValue: 1, duration: 1100, delay: 250, easing: Easing.inOut(Easing.cubic), useNativeDriver: false });
    go.start();
    return () => go.stop();
  }, [calm, draw, reached]);
  const hidden = draw.interpolate({ inputRange: [0, 1], outputRange: [LONG, 0] });
  const line = (on: boolean) => ({ stroke: FLOUR, strokeWidth: on ? 3.5 : 2, strokeOpacity: on ? 1 : 0.28, strokeLinecap: "round" as const, fill: "none" });
  const last = stops[stops.length - 1];
  return (
    <Svg style={[StyleSheet.absoluteFill, { pointerEvents: "none" }]} width="100%" height="100%">
      <Path d={cap(stops[0], 1)} {...line(reached > 0)} />
      {stops.slice(1).map((b, i) => {
        const a = stops[i], on = i + 1 < reached, newest = i + 2 === reached;
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        return (
          <React.Fragment key={i}>
            {([1, -1] as const).map((side) => (
              <React.Fragment key={side}>
                {(!on || newest) && <Path d={strand(a, b, side)} {...line(false)} />}
                {on && (newest
                  ? <AnimatedPath d={strand(a, b, side)} {...line(true)} strokeDasharray={[LONG, LONG]} strokeDashoffset={hidden} />
                  : <Path d={strand(a, b, side)} {...line(true)} />)}
                <Circle cx={mid.x + side * 20} cy={mid.y} r={3} fill={FLOUR} fillOpacity={on ? 1 : 0.4} />
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      })}
      <Path d={cap(last, 0)} {...line(reached >= stops.length)} />
    </Svg>
  );
}
