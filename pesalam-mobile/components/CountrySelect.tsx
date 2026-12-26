import React, { useMemo, useState } from "react";
import { FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { findCountries, type Country } from "../lib/countries";
import { PALETTE } from "../lib/theme";

/** A drop-down of countries with their dialling codes and a search box. */
export function CountrySelect({ value, onChange }: { value: Country; onChange: (country: Country) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const list = useMemo(() => findCountries(query), [query]);
  const close = () => { setOpen(false); setQuery(""); };
  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`Country: ${value.name}, plus ${value.dial}. Tap to change.`} style={s.field} onPress={() => setOpen(true)}>
        <Text style={s.text} numberOfLines={1}>{value.flag}  {value.name} (+{value.dial})</Text>
        <Text style={s.arrow}>▾</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <KeyboardAvoidingView style={s.shade} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <Pressable style={{ flex: 1 }} accessibilityLabel="Close the country list" onPress={close} />
          <View style={s.sheet}>
            <View style={s.head}>
              <Text style={s.title}>Choose your country</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Close" style={s.x} onPress={close}><Text style={s.title}>✕</Text></Pressable>
            </View>
            <TextInput value={query} onChangeText={setQuery} style={s.search} placeholder="Search a country or code" placeholderTextColor={PALETTE.inkMuted} accessibilityLabel="Search a country or code" autoCorrect={false} />
            <FlatList data={list} keyExtractor={(c) => c.iso} keyboardShouldPersistTaps="handled" initialNumToRender={14}
              ListEmptyComponent={<Text style={s.none}>No country found. Check the spelling.</Text>}
              renderItem={({ item }) => (
                <Pressable accessibilityRole="button" accessibilityState={{ selected: item.iso === value.iso }} style={[s.row, item.iso === value.iso && { backgroundColor: PALETTE.leafBg }]} onPress={() => { onChange(item); close(); }}>
                  <Text style={{ fontSize: 24 }}>{item.flag}</Text>
                  <Text style={[s.text, { flex: 1 }]}>{item.name}</Text>
                  <Text style={s.code}>+{item.dial}</Text>
                </Pressable>
              )} />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  field: { minHeight: 52, flexDirection: "row", alignItems: "center", borderWidth: 2, borderColor: PALETTE.bronze, borderRadius: 14, paddingHorizontal: 14, backgroundColor: PALETTE.white },
  text: { flexShrink: 1, fontSize: 16, color: PALETTE.ink, fontWeight: "600" },
  arrow: { marginLeft: "auto", fontSize: 18, color: PALETTE.ink },
  shade: { flex: 1, backgroundColor: "rgba(30,15,10,0.5)", alignItems: "stretch" },
  sheet: { height: "78%", width: "100%", maxWidth: 540, alignSelf: "center", backgroundColor: PALETTE.ivory, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 18, paddingTop: 12 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { fontSize: 19, fontWeight: "900", color: PALETTE.maroon },
  x: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  search: { minHeight: 50, borderWidth: 2, borderColor: PALETTE.bronze, borderRadius: 14, paddingHorizontal: 14, fontSize: 16, color: PALETTE.ink, backgroundColor: PALETTE.white, marginBottom: 8 },
  row: { minHeight: 52, flexDirection: "row", alignItems: "center", gap: 12, borderBottomWidth: 1, borderColor: PALETTE.goldBorder, paddingHorizontal: 6 },
  code: { fontWeight: "800", color: PALETTE.inkMuted },
  none: { textAlign: "center", color: PALETTE.inkMuted, padding: 24 },
});
