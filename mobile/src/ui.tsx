import React from "react";
import { ActivityIndicator, Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { cityName, listingPrice, mobileImageUri, type Listing, typeName } from "./api";

export const colors = { ink: "#24352B", green: "#315B43", sage: "#EAF0E8", paper: "#F8F7F2", muted: "#778178", line: "#E5E8E0", white: "#FFFFFF", gold: "#C58E46", red: "#A54E45" };
export function Page({ children, scroll = true }: React.PropsWithChildren<{ scroll?: boolean }>) {
  const safeAreaEdges = Platform.OS === "android" ? ["top"] as const : [] as const;
  if (!scroll) return <SafeAreaView edges={safeAreaEdges} style={styles.page}>{children}</SafeAreaView>;
  return <SafeAreaView edges={safeAreaEdges} style={styles.page}><ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView></SafeAreaView>;
}
export function Heading({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) {
  return <View style={styles.heading}>{kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}<Text style={styles.title}>{title}</Text>{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}</View>;
}
export function Button({ title, onPress, secondary = false, disabled = false }: { title: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={[styles.button, secondary && styles.buttonSecondary, disabled && { opacity: 0.55 }]}><Text style={[styles.buttonText, secondary && { color: colors.green }]}>{title}</Text></Pressable>;
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={{ gap: 7, marginBottom: 14 }}><Text style={styles.fieldLabel}>{label}</Text><TextInput placeholderTextColor="#A2AAA1" {...props} style={[styles.input, props.style]} accessibilityLabel={label}/></View>;
}
export function Choice({ label, options, value, onChange }: { label: string; options: { label: string; value: string }[]; value: string; onChange: (value: string) => void }) {
  return <View style={{ gap: 8 }}><Text style={styles.fieldLabel}>{label}</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>{options.map(x => <Pressable key={x.value} onPress={() => onChange(x.value)} style={[styles.chip, value === x.value && styles.chipActive]}><Text style={[styles.chipText, value === x.value && { color: colors.white }]}>{x.label}</Text></Pressable>)}</ScrollView></View>;
}
export function ListingCard({ listing, saved, onFavorite }: { listing: Listing; saved: boolean; onFavorite?: () => void }) {
  const photo = listing.images.find(x => x.isCover)?.url ?? listing.images[0]?.url;
  return <View style={styles.card}>
    <Link href={{ pathname: "/listing/[id]", params: { id: listing.id } }} asChild>
      <Pressable accessibilityRole="link"><View style={styles.photoWrap}>{photo ? <Image source={{ uri: mobileImageUri(photo) }} resizeMode="cover" style={styles.photo} accessibilityLabel={listing.images[0]?.altText ?? listing.title}/> : <View style={[styles.photo, { backgroundColor: colors.sage }]} />}<Text style={styles.tag}>{listing.transaction === "SALE" ? "FOR SALE" : "FOR RENT"}</Text></View>
        <View style={styles.cardBody}><Text numberOfLines={1} style={styles.cardTitle}>{listing.title}</Text><Text style={styles.location}>{listing.township} · {cityName(listing.city)}</Text><Text style={styles.price}>{listingPrice(listing)}</Text><Text style={styles.facts}>{listing.bedrooms != null ? `${listing.bedrooms} beds` : typeName(listing.propertyType)}{listing.bathrooms != null ? `  ·  ${listing.bathrooms} baths` : ""}{listing.areaAmount ? `  ·  ${listing.areaAmount.toLocaleString()} sqft` : ""}</Text></View>
      </Pressable>
    </Link>
    {onFavorite ? <Pressable accessibilityRole="button" accessibilityLabel={saved ? "Remove favorite" : "Save favorite"} onPress={onFavorite} style={styles.favorite}><Text style={{ fontSize: 22, color: saved ? colors.red : colors.ink }}>{saved ? "♥" : "♡"}</Text></Pressable> : null}
  </View>;
}
export function Loading() { return <View style={{ padding: 30 }}><ActivityIndicator color={colors.green}/></View>; }
export function ErrorMessage({ children }: React.PropsWithChildren) { return <Text accessibilityRole="alert" style={{ color: colors.red, lineHeight: 21, marginVertical: 12 }}>{children}</Text>; }

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper }, scroll: { flex: 1 }, content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 38, gap: 18 },
  heading: { gap: 7, marginBottom: 4 }, kicker: { color: colors.green, fontSize: 11, letterSpacing: 1.8, fontWeight: "700" }, title: { color: colors.ink, fontSize: 28, lineHeight: 34, fontWeight: "700" }, subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21 },
  button: { backgroundColor: colors.green, paddingHorizontal: 18, paddingVertical: 14, borderRadius: 12, alignItems: "center", justifyContent: "center" }, buttonSecondary: { backgroundColor: colors.sage }, buttonText: { color: colors.white, fontWeight: "700", fontSize: 15 },
  fieldLabel: { color: colors.ink, fontSize: 13, fontWeight: "600" }, input: { color: colors.ink, backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 11, paddingHorizontal: 13, paddingVertical: 12, fontSize: 15 },
  chip: { borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white, paddingVertical: 9, paddingHorizontal: 13, borderRadius: 22 }, chipActive: { backgroundColor: colors.green, borderColor: colors.green }, chipText: { color: colors.ink, fontWeight: "600", fontSize: 13 },
  card: { backgroundColor: colors.white, borderRadius: 16, overflow: "hidden", borderWidth: 1, borderColor: colors.line, marginBottom: 14, position: "relative" }, photoWrap: { height: 190, backgroundColor: colors.sage }, photo: { width: "100%", height: "100%" }, tag: { position: "absolute", top: 12, left: 12, backgroundColor: colors.white, color: colors.green, fontWeight: "700", fontSize: 10, letterSpacing: 1, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20 }, favorite: { position: "absolute", right: 12, top: 12, backgroundColor: colors.white, borderRadius: 22, width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  cardBody: { padding: 14, gap: 5 }, cardTitle: { fontSize: 17, fontWeight: "700", color: colors.ink }, location: { color: colors.muted, fontSize: 13 }, price: { color: colors.green, fontWeight: "700", fontSize: 15, marginTop: 5 }, facts: { color: colors.muted, fontSize: 12, marginTop: 2 },
});
