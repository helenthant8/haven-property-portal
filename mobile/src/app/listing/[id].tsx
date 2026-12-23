import { useEffect, useState } from "react";
import { Image, Linking, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { request, cityName, listingPrice, mobileImageUri, type Listing } from "../../api";
import { useSession } from "../../session";
import { Button, ErrorMessage, Loading, Page, colors } from "../../ui";

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const { user } = useSession(); const router = useRouter();
  const [item, setItem] = useState<Listing | null>(null); const [saved, setSaved] = useState(false); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  useEffect(() => { request<{ listing: Listing }>(`/listings/${id}`).then(x => setItem(x.listing)).catch(e => setError(e instanceof Error ? e.message : "Could not open this home.")).finally(() => setBusy(false)); }, [id]);
  useEffect(() => { if (user && id) request<{ items: Listing[] }>("/favorites").then(x => setSaved(x.items.some(i => i.id === id))).catch(() => {}); }, [user, id]);
  const toggle = async () => { if (!user) { router.push("/sign-in"); return; } const next = !saved; setSaved(next); try { await request(`/favorites/${id}`, { method: next ? "POST" : "DELETE" }); } catch { setSaved(!next); setError("Could not update your saved homes."); } };
  if (busy) return <Page><Loading/></Page>; if (error && !item) return <Page><ErrorMessage>{error}</ErrorMessage></Page>; if (!item) return null;
  const photo = item.images.find(x => x.isCover)?.url ?? item.images[0]?.url;
  return <Page><View style={{ gap: 17 }}>
    {photo ? <Image source={{ uri: mobileImageUri(photo) }} resizeMode="cover" style={{ width: "100%", height: 260, borderRadius: 17, backgroundColor: colors.sage }} accessibilityLabel={item.images[0]?.altText ?? item.title}/> : null}
    <View style={{ gap: 7 }}><Text style={{ color: colors.green, fontSize: 12, fontWeight: "700", letterSpacing: 1.2 }}>{item.transaction === "SALE" ? "FOR SALE" : "FOR RENT"} · {item.propertyType.replace("_", " ")}</Text><Text style={{ color: colors.ink, fontSize: 26, fontWeight: "700", lineHeight: 32 }}>{item.title}</Text><Text style={{ color: colors.muted }}>{item.township}{item.addressText ? ` · ${item.addressText}` : ""}, {cityName(item.city)}</Text><Text style={{ color: colors.green, fontSize: 21, fontWeight: "800", marginTop: 4 }}>{listingPrice(item)}</Text></View>
    <View style={{ backgroundColor: colors.white, borderRadius: 14, borderColor: colors.line, borderWidth: 1, padding: 15 }}><Text style={{ color: colors.ink, fontWeight: "700" }}>Home details</Text><Text style={{ color: colors.muted, marginTop: 8, lineHeight: 22 }}>{[item.bedrooms != null ? `${item.bedrooms} bedrooms` : null, item.bathrooms != null ? `${item.bathrooms} bathrooms` : null, item.areaAmount ? `${item.areaAmount.toLocaleString()} ${item.areaUnit === "SQM" ? "sqm" : "sq ft"}` : null].filter(Boolean).join("  ·  ") || "More details available from the owner"}</Text></View>
    <View style={{ gap: 8 }}><Text style={{ color: colors.ink, fontSize: 18, fontWeight: "700" }}>About this home</Text><Text style={{ color: colors.muted, lineHeight: 22 }}>{item.description}</Text></View>
    {item.amenities.length ? <View style={{ gap: 8 }}><Text style={{ color: colors.ink, fontSize: 18, fontWeight: "700" }}>Amenities</Text><Text style={{ color: colors.muted, lineHeight: 22 }}>{item.amenities.join("  ·  ")}</Text></View> : null}
    <View style={{ backgroundColor: colors.sage, padding: 17, borderRadius: 15, gap: 10 }}><Text style={{ color: colors.ink, fontSize: 17, fontWeight: "700" }}>Talk to the owner</Text><Text style={{ color: colors.muted }}>{item.contactName} · {item.contactPhone}</Text><Button title={`Call ${item.contactName}`} onPress={() => Linking.openURL(`tel:${item.contactPhone.replaceAll(" ", "")}`)}/></View>
    <Button title={saved ? "♥  Saved to favorites" : "♡  Save this home"} secondary onPress={() => void toggle()}/>
    <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18 }}>Owner-provided listing details. Local sample listings are for demonstration and are not verified.</Text>
    {error ? <ErrorMessage>{error}</ErrorMessage> : null}
  </View></Page>;
}
