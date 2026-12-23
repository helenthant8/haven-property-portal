import { useCallback, useState } from "react";
import { Link, useFocusEffect, useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { mobileImageUri, request, listingPrice, type Listing } from "../../api";
import { useSession } from "../../session";
import { Button, ErrorMessage, Heading, Loading, Page, colors } from "../../ui";

export default function OwnerListingsScreen() {
  const { user, loading } = useSession(); const router = useRouter(); const [items, setItems] = useState<Listing[]>([]); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  useFocusEffect(useCallback(() => { if (!loading && user?.role === "OWNER") request<{ items: Listing[] }>("/owner/listings").then(x => setItems(x.items)).catch(e => setError(e instanceof Error ? e.message : "Could not load listings.")).finally(() => setBusy(false)); else if (!loading) setBusy(false); }, [user, loading]));
  if (!loading && user?.role !== "OWNER") return <Page><Heading title="Owner access" subtitle="Sign in with an Owner account to manage listings."/><Button title="Sign in" onPress={() => router.push("/sign-in")}/></Page>;
  return <Page><View style={{ gap: 14 }}><Heading kicker="OWNER WORKSPACE" title="My listings" subtitle="Publish a property now or keep it as a draft."/><Button title="＋  Add a property" onPress={() => router.push("/owner/new")}/>{busy ? <Loading/> : error ? <ErrorMessage>{error}</ErrorMessage> : items.length ? items.map(item => <View key={item.id} style={{ backgroundColor: colors.white, padding: 12, borderRadius: 14, borderColor: colors.line, borderWidth: 1, flexDirection: "row", gap: 12, alignItems: "center" }}>
    {item.images[0]?.url ? <Image source={{ uri: mobileImageUri(item.images[0].url) }} resizeMode="cover" style={{ width: 74, height: 74, borderRadius: 10, backgroundColor: colors.sage }}/> : null}
    <View style={{ flex: 1, gap: 5 }}><Link href={{ pathname: "/listing/[id]", params: { id: item.id } }} style={{ color: colors.ink, fontWeight: "700" }}>{item.title}</Link><Text style={{ color: colors.muted, fontSize: 12 }}>{item.township} · {listingPrice(item)}</Text><Text style={{ color: item.status === "PUBLISHED" ? colors.green : colors.gold, fontSize: 11, fontWeight: "700" }}>{item.status}</Text></View>
    {item.status !== "ARCHIVED" ? <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/owner/edit/[id]", params: { id: item.id } })}><Text style={{ color: colors.green, fontWeight: "700" }}>Edit</Text></Pressable> : null}
  </View>) : <Text style={{ color: colors.muted }}>No listings yet. Add your first property to get started.</Text>}</View></Page>;
}
