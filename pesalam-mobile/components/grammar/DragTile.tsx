import React, { useRef, useState } from "react";
import { Animated, PanResponder, Platform, Pressable, Text } from "react-native";
import { b } from "./Bits";

/** A tile that can be dragged to a place, or simply tapped. The screen stops scrolling while it is held. */
export function DragTile({ label, onTap, onDrop, onLock }: { label: string; onTap: () => void; onDrop: (x: number, y: number) => void; onLock: (on: boolean) => void }) {
  const at = useRef(new Animated.ValueXY()).current;
  const [held, setHeld] = useState(false);
  const live = useRef({ onDrop, onLock });
  live.current = { onDrop, onLock };
  const pan = useRef(PanResponder.create({
    // A still finger is a tap, so it is left to the button. A moving one is a drag.
    onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) + Math.abs(g.dy) > 5,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: () => { setHeld(true); live.current.onLock(true); },
    onPanResponderMove: (_, g) => at.setValue({ x: g.dx, y: g.dy }),
    // Where the finger lifts, not the last move: a quick flick can end before its last move is counted.
    onPanResponderRelease: ({ nativeEvent: e }) => { finish(); live.current.onDrop(e.pageX, e.pageY); },
    onPanResponderTerminate: () => finish(),
  })).current;
  function finish() {
    setHeld(false);
    live.current.onLock(false);
    Animated.spring(at, { toValue: { x: 0, y: 0 }, friction: 7, useNativeDriver: false }).start();
  }
  return (
    <Animated.View {...pan.panHandlers} style={[{ transform: [{ translateX: at.x }, { translateY: at.y }, { scale: held ? 1.08 : 1 }], zIndex: held ? 9 : 1 }, Platform.OS === "web" && ({ touchAction: "none", userSelect: "none", cursor: "grab" } as object)]}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Place ${label}`} style={[b.tile, { minHeight: 56 }]} onPressIn={() => onLock(true)} onPressOut={() => { if (!held) onLock(false); }} onPress={onTap}>
        <Text selectable={false} style={b.ta}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}
