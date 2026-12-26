import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { DAILY_PADI, LESSON_FEE, REWARD, SHOP, whyNot, type Item } from "../lib/bank";
import { coins, type ProgressState } from "../lib/progress";
import { playSfx } from "../lib/sfx";
import { PALETTE } from "../lib/theme";

export function BankTab({ progress, onBuy }: { progress: ProgressState; onBuy: (id: string) => void }) {
  const [asking, setAsking] = useState<string | null>(null);
  const lessons = Math.floor(progress.bank.purse / LESSON_FEE);

  const row = (item: Item) => {
    const block = whyNot(progress, item);
    const sure = asking === item.id && !block;
    return (
      <View key={item.id} style={s.item}>
        <Text style={s.icon}>{item.icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{item.ta} · {item.name}</Text>
          <Text style={s.about}>{item.about}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={block ? `${item.name}: ${block}` : `Buy ${item.name} for ${item.price} kaasu`}
          disabled={!!block}
          onPress={() => {
            if (!sure) return setAsking(item.id); // One tap asks, the second buys.
            playSfx("win");
            setAsking(null);
            onBuy(item.id);
          }}
          style={[s.buy, !!block && s.blocked, sure && s.sure]}
        >
          <Text style={[s.buyText, !!block && { color: PALETTE.inkMuted }]}>{block === "Yours" ? "✓ Yours" : sure ? "Buy it?" : `🪙 ${item.price}`}</Text>
          {!!block && block !== "Yours" && <Text style={s.short}>{block}</Text>}
        </Pressable>
      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
      <Text style={s.title}>சங்க வங்கி · Sangam Bank</Text>
      <View style={s.vault}>
        <View style={s.half}>
          <Text style={s.label}>TODAY’S PADI</Text>
          <Text style={s.sum}>👛 {progress.bank.purse}</Text>
          <Text style={s.small}>{lessons === 0 ? "Empty. New padi tomorrow!" : `Enough for ${lessons} lesson${lessons === 1 ? "" : "s"}`}</Text>
        </View>
        <View style={[s.half, s.line]}>
          <Text style={s.label}>YOUR SAVINGS</Text>
          <Text style={s.sum}>🪙 {coins(progress)}</Text>
          <Text style={s.small}>kaasu to spend below</Text>
        </View>
      </View>
      <Text style={s.rule}>
        Every day the bank gives you {DAILY_PADI} kaasu as padi (படி), travel money. A lesson costs {LESSON_FEE}.
        Finish a new lesson to save {REWARD.lesson}, and a whole land to save {REWARD.land}. Reviews are always free. It is play money, only for this app.
      </Text>

      <Text style={s.heading}>For the journey</Text>
      {SHOP.filter((i) => i.kind === "help").map(row)}
      <Text style={s.heading}>Treasures of Tamilakam · {progress.bank.owned.length}/{SHOP.filter((i) => i.kind === "treasure").length}</Text>
      {SHOP.filter((i) => i.kind === "treasure").map(row)}

      {progress.bank.book.length > 0 && <Text style={s.heading}>Passbook</Text>}
      {progress.bank.book.slice(0, 8).map((e, i) => (
        <View key={i} style={s.entry}>
          <Text style={s.about}>{e.date.slice(5)}  {e.what}</Text>
          <Text style={[s.amount, e.amount < 0 && { color: PALETTE.maroon }]}>{e.amount > 0 ? "+" : "−"}{Math.abs(e.amount)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 23, fontWeight: "900", color: PALETTE.maroon, marginTop: 8 },
  vault: { flexDirection: "row", backgroundColor: PALETTE.maroon, borderRadius: 24, borderBottomWidth: 6, borderColor: PALETTE.maroonDark, paddingVertical: 18, marginTop: 12 },
  half: { flex: 1, paddingHorizontal: 16 },
  line: { borderLeftWidth: 1, borderLeftColor: "rgba(255,255,255,0.3)" },
  label: { color: "#FFE5B4", fontSize: 11, fontWeight: "900", letterSpacing: 0.6 },
  sum: { color: PALETTE.white, fontSize: 30, fontWeight: "900", marginTop: 4 },
  small: { color: PALETTE.white, fontSize: 12, marginTop: 2 },
  rule: { color: PALETTE.inkMuted, lineHeight: 20, marginTop: 12 },
  heading: { fontSize: 17, fontWeight: "900", color: PALETTE.ink, marginTop: 20, marginBottom: 2 },
  item: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: PALETTE.white, borderWidth: 2, borderColor: PALETTE.goldBorder, borderRadius: 18, padding: 12, marginTop: 8 },
  icon: { fontSize: 32 },
  name: { fontWeight: "900", color: PALETTE.ink, fontSize: 15 },
  about: { color: PALETTE.inkMuted, fontSize: 13, lineHeight: 18, marginTop: 2 },
  buy: { minWidth: 88, minHeight: 46, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: PALETTE.gold, paddingHorizontal: 8 },
  sure: { backgroundColor: "#8FD3A8" },
  blocked: { backgroundColor: PALETTE.disabled },
  buyText: { fontWeight: "900", color: PALETTE.ink },
  short: { fontSize: 10, color: PALETTE.inkMuted, fontWeight: "700" },
  entry: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 7, borderBottomWidth: 1, borderColor: PALETTE.goldBorder },
  amount: { fontWeight: "900", color: PALETTE.leafDark },
});
