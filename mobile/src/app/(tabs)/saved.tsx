import { useCallback, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { request, type Listing } from "../../api";
import { useSession } from "../../session";
import { Button, ErrorMessage, Heading, ListingCard, Loading, Page, colors } from "../../ui";

export default function SavedScreen() {
  const { user } = useSession(); const router = useRouter(); const [items, setItems] = useState<Listing[]>([]); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  useFocusEffect(useCallback(() => { if (!user) { setBusy(false); setItems([]); return; } setBusy(true); request<{ items: Listing[] }>("/favorites").then(x => setItems(x.items)).catch(e => setError(e instanceof Error ? e.message : "Could not load favorites.")).finally(() => setBusy(false)); }, [user]));
  const remove = async (id: string) => { setItems(items.filter(x => x.id !== id)); try { await request(`/favorites/${id}`, { method: "DELETE" }); } catch { setError("Could not update your saved homes."); } };
  return <Page><Heading kicker="YOUR SHORTLIST" title="Saved homes" subtitle="Keep the places you love close at hand."/>
    {!user ? <View style={{ backgroundColor: colors.white, padding: 20, borderRadius: 16, gap: 12 }}><Text style={{ color: colors.ink, fontSize: 16 }}>Sign in to save homes and see them here.</Text><Button title="Sign in" onPress={() => router.push("/sign-in")}/></View> : null}
    {busy ? <Loading/> : error ? <ErrorMessage>{error}</ErrorMessage> : items.length ? items.map(x => <ListingCard key={x.id} listing={x} saved onFavorite={() => void remove(x.id)}/>) : user ? <Text style={{ color: colors.muted }}>No saved homes yet. Tap the heart on a home to add it here.</Text> : null}
  </Page>;
}
