import { useCallback, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import { Alert, Text, View } from "react-native";
import { request, type Listing } from "../api";
import { useSession } from "../session";
import { Button, ErrorMessage, Heading, Loading, Page, colors } from "../ui";

type Summary = { listings: number; published: number; users: number; drafts: number };
export default function AdminScreen() {
  const { user, loading } = useSession(); const router = useRouter(); const [summary, setSummary] = useState<Summary | null>(null); const [items, setItems] = useState<Listing[]>([]); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  const load = useCallback(async () => { try { const [a,b] = await Promise.all([request<Summary>("/admin/summary"), request<{ items: Listing[] }>("/admin/listings")]); setSummary(a); setItems(b.items); } catch (e) { setError(e instanceof Error ? e.message : "Could not load the admin workspace."); } finally { setBusy(false); } }, []);
  useFocusEffect(useCallback(() => { if (!loading && user?.role === "ADMIN") void load(); else if (!loading) setBusy(false); }, [loading, user, load]));
  const moderate = (item: Listing) => {
    const action = item.status === "ARCHIVED" ? "restore" : "archive";
    const apply = async () => { try { await request(`/admin/listings/${item.id}/${action}`, { method: "POST" }); await load(); } catch (e) { setError(e instanceof Error ? e.message : "Could not update listing."); } };
    if (action === "archive") Alert.alert("Archive this listing?", "It will disappear from public search until an admin restores it.", [{ text: "Cancel", style: "cancel" }, { text: "Archive", style: "destructive", onPress: () => void apply() }]);
    else void apply();
  };
  if (!loading && user?.role !== "ADMIN") return <Page><Heading title="Admin access" subtitle="Sign in with an Admin account to moderate listings."/><Button title="Sign in" onPress={() => router.push("/sign-in")}/></Page>;
  return <Page><Heading kicker="PORTAL OVERVIEW" title="Admin workspace" subtitle="Review listings and keep the portal current."/>{busy ? <Loading/> : error ? <ErrorMessage>{error}</ErrorMessage> : <>
    {summary ? <View style={{ flexDirection: "row", gap: 8 }}>{[["All listings",summary.listings],["Published",summary.published],["Drafts",summary.drafts],["Members",summary.users]].map(([label,value]) => <View key={String(label)} style={{ flex: 1, backgroundColor: colors.white, padding: 10, borderRadius: 12 }}><Text style={{ color: colors.muted, fontSize: 10 }}>{label}</Text><Text style={{ color: colors.green, fontSize: 21, fontWeight: "800", marginTop: 4 }}>{value}</Text></View>)}</View> : null}
    <Text style={{ color: colors.ink, fontSize: 18, fontWeight: "700", marginTop: 5 }}>All listings</Text>
    {items.map(item => <View key={item.id} style={{ backgroundColor: colors.white, padding: 14, borderRadius: 14, gap: 8, borderColor: colors.line, borderWidth: 1 }}><Text style={{ color: colors.ink, fontWeight: "700" }}>{item.title}</Text><Text style={{ color: colors.muted }}>{item.township} · {item.status}</Text><Button title={item.status === "ARCHIVED" ? "Restore listing" : "Archive listing"} secondary onPress={() => void moderate(item)}/></View>)}
  </>}</Page>;
}
