import React, { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { PALETTE } from "../lib/theme";
import { playSfx } from "../lib/sfx";
import { useCalm } from "./stage/useCalm";

/** Tactile 3D arcade-style button that squishes down on press and springs back. */
export function BouncyButton({
  children,
  onPress,
  disabled,
  color = PALETTE.maroon,
  lipColor = PALETTE.maroonDark,
  silent = false,
  style,
}: {
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
  lipColor?: string;
  silent?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  const pressIn = () => {
    if (disabled) return;
    if (!silent) playSfx("tap");
    Animated.spring(anim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 44,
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
  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.96] });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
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
  duration = 1500,
  style,
}: {
  children: React.ReactNode;
  amplitude?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const bob = useRef(new Animated.Value(0)).current;
  const calm = useCalm();

  useEffect(() => {
    if (calm) { bob.setValue(0); return; }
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
  }, [bob, duration, calm]);

  const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -amplitude] });
  return <Animated.View style={[style, { transform: [{ translateY }] }]}>{children}</Animated.View>;
}

/** Horizontal cartoon shake on wrong answers or misses. */
export function WiggleShake({
  triggerKey,
  children,
  style,
}: {
  triggerKey: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const shake = useRef(new Animated.Value(0)).current;
  const calm = useCalm();

  useEffect(() => {
    if (triggerKey <= 0 || calm) return;
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: -11, duration: 55, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 11, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -8, duration: 55, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 7, duration: 55, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  }, [triggerKey, shake]);

  return <Animated.View style={[style, { transform: [{ translateX: shake }] }]}>{children}</Animated.View>;
}

/** Juicy spring pop when catching items, celebrating, or tapping a letter. */
export function ReactionPop({
  triggerKey,
  children,
  style,
}: {
  triggerKey: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (triggerKey <= 0) return;
    scale.setValue(0.84);
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 140,
      useNativeDriver: true,
    }).start();
  }, [triggerKey, scale]);

  return <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>;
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
  const calm = useCalm();

  useEffect(() => {
    if (!active || calm) {
      pulse.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1300,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [active, pulse, calm]);

  if (!active) return null;

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] });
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

/** Floating score/reaction toast (+15 XP!, NOM NOM!, etc.) that rises and fades out. */
export function FloatingPopup({
  triggerKey,
  label,
  color = PALETTE.leafGreen,
}: {
  triggerKey: number;
  label: string;
  color?: string;
}) {
  const prog = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (triggerKey <= 0 || !label) return;
    prog.setValue(0);
    Animated.timing(prog, {
      toValue: 1,
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [triggerKey, label, prog]);

  if (triggerKey <= 0 || !label) return null;

  const translateY = prog.interpolate({ inputRange: [0, 1], outputRange: [10, -78] });
  const opacity = prog.interpolate({ inputRange: [0, 0.15, 0.75, 1], outputRange: [0, 1, 1, 0] });
  const scale = prog.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0.6, 1.15, 0.95] });

  return (
    <View pointerEvents="none" style={s.popupWrap}>
      <Animated.Text
        style={[
          s.popupText,
          { color, opacity, transform: [{ translateY }, { scale }] },
        ]}
      >
        {label}
      </Animated.Text>
    </View>
  );
}

const CONFETTI_SPECS = [
  { x: -110, y: -120, emoji: "✨" },
  { x: 105, y: -130, emoji: "🌺" },
  { x: -75, y: -170, emoji: "🥭" },
  { x: 70, y: -165, emoji: "🎉" },
  { x: 0, y: -190, emoji: "🪔" },
  { x: -130, y: -60, emoji: "⭐" },
  { x: 130, y: -65, emoji: "🦜" },
  { x: -35, y: -130, emoji: "🌼" },
  { x: 40, y: -115, emoji: "🔥" },
];

/** Celebratory burst of floating heritage icons whenever triggerKey increments. */
export function ConfettiBurst({ triggerKey }: { triggerKey: number }) {
  const prog = useRef(new Animated.Value(0)).current;
  const calm = useCalm();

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

  if (triggerKey <= 0 || calm) return null;

  return (
    <View pointerEvents="none" style={s.confettiWrap}>
      {CONFETTI_SPECS.map((c, idx) => {
        const translateX = prog.interpolate({ inputRange: [0, 1], outputRange: [0, c.x] });
        const translateY = prog.interpolate({ inputRange: [0, 1], outputRange: [20, c.y] });
        const opacity = prog.interpolate({ inputRange: [0, 0.2, 0.85, 1], outputRange: [0, 1, 1, 0] });
        const scale = prog.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0.4, 1.3, 0.8] });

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
  popupWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "36%",
    zIndex: 45,
    alignItems: "center",
  },
  popupText: {
    fontSize: 24,
    fontWeight: "900",
    textShadowColor: "rgba(255,255,255,0.9)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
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
