import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SHOP, whyNot } from "../lib/bank";
import { coins, type ProgressState } from "../lib/progress";
import { PALETTE } from "../lib/theme";
import { BouncyButton } from "./MotionPrimitives";

/** The day's padi is spent. Say so kindly, and offer what is still possible today. */
export function EmptyPurse({ progress, due, onMeal, onReview, onClose }: {
  progress: ProgressState; due: number; onMeal: () => void; onReview: () => void; onClose: () => void;
}) {
  const meal = SHOP.find((i) => i.id === "meal")!;
  const block = whyNot(progress, meal);
  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <View style={s.shade}>
        <View style={s.card}>
          <Text style={{ fontSize: 48 }}>👛</Text>
          <Text style={s.title}>Your purse is empty</Text>
          <Text style={s.body}>You have travelled far today! The Sangam Bank opens again tomorrow with fresh padi. The story will wait for you.</Text>
          <View style={{ width: "100%", gap: 10, marginTop: 16 }}>
            {due > 0 && <BouncyButton onPress={onReview} color={PALETTE.leafGreen} lipColor={PALETTE.leafDark}><Text style={s.go}>🔁 Free review · {due} due</Text></BouncyButton>}
            <BouncyButton disabled={!!block} onPress={onMeal} color={PALETTE.gold} lipColor={PALETTE.goldDark}>
              <Text style={[s.go, { color: PALETTE.ink }]}>🍱 One more lesson · 🪙 {meal.price}</Text>
            </BouncyButton>
            <Text style={s.small}>You have 🪙 {coins(progress)}{block ? ` · ${block}` : ""}</Text>
          </View>
          <Pressable accessibilityRole="button" style={s.close} onPress={onClose}><Text style={s.closeText}>See you tomorrow</Text></Pressable>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  shade: { flex: 1, backgroundColor: "rgba(30,15,10,0.6)", alignItems: "center", justifyContent: "center", padding: 22 },
  card: { width: "100%", maxWidth: 400, alignItems: "center", backgroundColor: PALETTE.ivory, borderRadius: 26, padding: 22 },
  title: { fontSize: 23, fontWeight: "900", color: PALETTE.maroon, marginTop: 6 },
  body: { fontSize: 15, lineHeight: 22, color: PALETTE.ink, textAlign: "center", marginTop: 8 },
  go: { color: PALETTE.white, fontWeight: "900", fontSize: 16 },
  small: { textAlign: "center", color: PALETTE.inkMuted, fontWeight: "700" },
  close: { minHeight: 48, justifyContent: "center", marginTop: 6 },
  closeText: { color: PALETTE.indigo, fontWeight: "800" },
});
