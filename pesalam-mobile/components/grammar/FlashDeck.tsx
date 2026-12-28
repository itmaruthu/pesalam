import React, { useEffect, useRef, useState } from "react";
import { Animated, PanResponder, Platform, Pressable, Text, View } from "react-native";
import { stopSpeaking } from "../../lib/api";
import { raw } from "../../lib/grammar/lessons";
import { playSfx } from "../../lib/sfx";
import { PALETTE } from "../../lib/theme";
import { Frame, p } from "../challenges/Parts";
import { useT } from "../HomeLanguage";
import { BouncyButton, ConfettiBurst } from "../MotionPrimitives";
import { b, hear } from "./Bits";

/** One-letter words. Swipe right when you know it, left to see it again. */
export function FlashDeck({ known, onKnown, onExit }: { known: string[]; onKnown: (ta: string) => void; onExit: () => void }) {
  const t = useT();
  // Cards not known yet come first; when all are known, the whole deck is practice.
  const [deck, setDeck] = useState(() => { const left = raw.flash.filter((c) => !known.includes(c.ta)); return left.length ? left : [...raw.flash]; });
  const [open, setOpen] = useState(false);
  const [total] = useState(deck.length);
  const card = deck[0];
  const at = useRef(new Animated.ValueXY()).current;
  const busy = useRef(false);
  useEffect(() => () => void stopSpeaking(), []);

  function go(knows: boolean) {
    if (busy.current || !card) return;
    busy.current = true;
    playSfx(knows ? "win" : "tap");
    Animated.timing(at, { toValue: { x: knows ? 420 : -420, y: 30 }, duration: 220, useNativeDriver: false }).start(() => {
      if (knows) onKnown(card.ta);
      setDeck((d) => (knows ? d.slice(1) : [...d.slice(1), d[0]]));
      setOpen(false);
      at.setValue({ x: 0, y: 0 });
      busy.current = false;
    });
  }
  const live = useRef(go);
  live.current = go;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 6 && Math.abs(g.dx) > Math.abs(g.dy),
    onPanResponderTerminationRequest: () => false,
    onPanResponderMove: (_, g) => at.setValue({ x: g.dx, y: 0 }),
    onPanResponderRelease: (_, g) => (Math.abs(g.dx) > 90 || (Math.abs(g.vx) > 0.5 && Math.abs(g.dx) > 25) ? live.current(g.dx > 0) : back()),
    onPanResponderTerminate: () => back(),
  })).current;
  const back = () => Animated.spring(at, { toValue: { x: 0, y: 0 }, friction: 6, useNativeDriver: false }).start();

  if (!card)
    return (
      <Frame title={t("One-letter words")} onExit={onExit} foot={<BouncyButton onPress={onExit} color={PALETTE.maroon} lipColor={PALETTE.maroonDark}><Text style={p.go}>{t("Back to grammar")}</Text></BouncyButton>}>
        <ConfettiBurst triggerKey={1} />
        <Text style={p.big}>{t("அருமை! You know them all!")}</Text>
        <View style={[b.wrap, { justifyContent: "center" }]}>{raw.flash.map((c) => <Pressable key={c.ta} accessibilityRole="button" accessibilityLabel={`Hear ${c.ta}, ${c.en}`} style={b.tile} onPress={() => hear(c.ta)}><Text style={[b.ta, b.center]}>{c.ta}</Text><Text style={b.en}>{c.en}</Text></Pressable>)}</View>
      </Frame>
    );
  return (
    <Frame title="ஓரெழுத்து ஒருமொழி" note={`${total - deck.length}/${total}`} onExit={onExit}>
      <Text style={p.lead}>{t("In Tamil, one letter can be a whole word. Tap the card to turn it.")}</Text>
      <Animated.View {...pan.panHandlers} style={[{ transform: [{ translateX: at.x }, { translateY: at.y }, { rotate: at.x.interpolate({ inputRange: [-300, 300], outputRange: ["-14deg", "14deg"] }) }] }, Platform.OS === "web" && ({ touchAction: "pan-y", userSelect: "none" } as object)]}>
        <Pressable accessibilityRole="button" accessibilityLabel={open ? `${card.ta} means ${card.en}` : `${card.ta}. Tap to see the meaning.`} onPress={() => { setOpen(!open); if (!open) hear(card.ta); }}
          style={{ height: 300, borderRadius: 28, borderWidth: 3, borderBottomWidth: 8, borderColor: open ? PALETTE.leafGreen : PALETTE.gold, backgroundColor: open ? PALETTE.leafBg : PALETTE.white, alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Text selectable={false} style={{ fontSize: open ? 60 : 110, lineHeight: open ? 90 : 160, fontWeight: "900", color: PALETTE.maroon }}>{card.ta}</Text>
          {open ? <>
            <Text selectable={false} style={{ fontSize: 26, lineHeight: 34, fontWeight: "900", color: PALETTE.ink }}>{t(card.en)}</Text>
            <Text selectable={false} style={p.roman}>{card.ta_meaning}</Text>
          </> : <Text selectable={false} style={p.tip}>{t("What does it mean?")}</Text>}
        </Pressable>
      </Animated.View>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <Pressable accessibilityRole="button" style={[b.option, { flex: 1, alignItems: "center" }]} onPress={() => go(false)}><Text style={p.choiceTitle}>← {t("Again")}</Text></Pressable>
        <Pressable accessibilityRole="button" style={[b.option, b.right, { flex: 1, alignItems: "center" }]} onPress={() => go(true)}><Text style={p.choiceTitle}>{t("I know it")} →</Text></Pressable>
      </View>
      <Pressable accessibilityRole="button" style={p.link} onPress={() => hear(card.ta)}><Text style={p.linkText}>{t("🔊 Hear it")}</Text></Pressable>
    </Frame>
  );
}
