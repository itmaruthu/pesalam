import React, { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { PALETTE } from "../lib/theme";

/** Tactile 3D arcade-style button that squishes down on press and springs back. */
export function BouncyButton({
  children,
  onPress,
  disabled,
  color = PALETTE.maroon,
  lipColor = PALETTE.maroonDark,
  style,
}: {
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
  lipColor?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  const pressIn = () => {
    if (disabled) return;
    Animated.spring(anim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(anim, {
      toValue: 0,
      useNativeDriver: true,
      speed: 28,
      bounciness: 10,
    }).start();
  };

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 3] });
  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.97] });

  return (
    <Pressable
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      disabled={disabled}
      style={{ opacity: disabled ? 0.65 : 1 }}
    >
      <Animated.View
        style={[
          s.bouncyBase,
          {
            backgroundColor: disabled ? PALETTE.disabled : color,
            borderBottomColor: disabled ? PALETTE.disabledDark : lipColor,
            transform: [{ translateY }, { scale }],
          },
          style,
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}

/** Gentle continuous floating bob animation for mascots, badges, and callouts. */
export function FloatingBob({
  children,
  amplitude = 5,
  duration = 1600,
  style,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const bob = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(bob, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [bob, duration]);

  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -amplitude] });
  return <Animated.View style={[style, { transform: [{ translateY }] }]}>{children}</Animated.View>;
}

/** Expanding warm pulse ring behind active nodes or the recording microphone. */
export function PulseRing({
  active = true,
  color = PALETTE.gold,
  size = 96,
}: {
  active?: boolean;
  color?: string;
  size?: number;
}) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) {
      pulse.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1400,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [active, pulse]);

  if (!active) return null;

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.48] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        opacity,
        transform: [{ scale }],
      }}
    />
  );
}

const CONFETTI_SPECS = [
  { x: -110, y: -120, color: PALETTE.gold, emoji: "✨" },
  { x: 105, y: -130, color: PALETTE.maroon, emoji: "🌺" },
  { x: -75, y: -170, color: PALETTE.leafGreen, emoji: "🌿" },
  { x: 70, y: -165, color: PALETTE.indigo, emoji: "🎉" },
  { x: 0, y: -190, color: PALETTE.gold, emoji: "🪔" },
  { x: -130, y: -60, color: PALETTE.coral, emoji: "⭐" },
  { x: 130, y: -65, color: PALETTE.plum, emoji: "🦜" },
  { x: -35, y: -130, color: PALETTE.gold, emoji: "🌼" },
  { x: 40, y: -115, color: PALETTE.leafGreen, emoji: "✨" },
];

/** Celebratory burst of floating heritage icons whenever triggerKey increments. */
export function ConfettiBurst({ triggerKey }: { triggerKey: number }) {
  const prog = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (triggerKey <= 0) return;
    prog.setValue(0);
    Animated.timing(prog, {
      toValue: 1,
      duration: 950,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [triggerKey, prog]);

  if (triggerKey <= 0) return null;

  return (
    <View pointerEvents="none" style={s.confettiWrap}>
      {CONFETTI_SPECS.map((c, idx) => {
        const translateX = prog.interpolate({ inputRange: [0, 1], outputRange: [0, c.x] });
        const translateY = prog.interpolate({ inputRange: [0, 1], outputRange: [20, c.y] });
        const opacity = prog.interpolate({ inputRange: [0, 0.2, 0.85, 1], outputRange: [0, 1, 1, 0] });
        const scale = prog.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0.4, 1.25, 0.8] });

        return (
          <Animated.Text
            key={idx}
            style={{
              position: "absolute",
              fontSize: 22,
              opacity,
              transform: [{ translateX }, { translateY }, { scale }],
            }}
          >
            {c.emoji}
          </Animated.Text>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bouncyBase: {
    borderRadius: 18,
    borderBottomWidth: 5,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  confettiWrap: {
    position: "absolute",
    left: "50%",
    top: "45%",
    zIndex: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
