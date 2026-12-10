import { useCallback, useEffect, useState } from "react";
import { Link, useFocusEffect, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { request, type Listing } from "../../api";
import { useSession } from "../../session";
import { Button, Choice, ErrorMessage, Field, Heading, ListingCard, Loading, Page, colors } from "../../ui";

const cityOptions = [{ label: "All cities", value: "" }, { label: "Yangon", value: "YANGON" }, { label: "Mandalay", value: "MANDALAY" }];
const dealOptions = [{ label: "Buy", value: "SALE" }, { label: "Rent", value: "RENT" }];
const typeOptions = [{ label: "Any type", value: "" }, { label: "Apartment", value: "APARTMENT" }, { label: "House", value: "HOUSE" }, { label: "Land", value: "LAND" }, { label: "Commercial", value: "COMMERCIAL" }];

export default function BrowseScreen() {
  const [items, setItems] = useState<Listing[]>([]); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  const [deal, setDeal] = useState("SALE"); const [city, setCity] = useState(""); const [type, setType] = useState("");
  const [minPrice, setMinPrice] = useState(""); const [maxPrice, setMaxPrice] = useState(""); const [bedrooms, setBedrooms] = useState(""); const [sort, setSort] = useState("newest"); const [page, setPage] = useState(1); const [pages, setPages] = useState(1);
  const [favorites, setFavorites] = useState<string[]>([]);
  const { user } = useSession(); const router = useRouter();
  const load = useCallback(async (nextPage = 1) => {
    setBusy(true); setError("");
    try {
      const query = new URLSearchParams({ transaction: deal, limit: "12", page: String(nextPage), sort, ...(city ? { city } : {}), ...(type ? { propertyType: type } : {}), ...(minPrice ? { minPrice } : {}), ...(maxPrice ? { maxPrice } : {}), ...(bedrooms ? { bedrooms } : {}) });
      const data = await request<{ items: Listing[]; pages: number }>(`/listings?${query}`); setItems(current => nextPage === 1 ? data.items : [...current, ...data.items]); setPage(nextPage); setPages(data.pages);
    }
    catch (e) { setError(e instanceof Error ? e.message : "Could not load homes."); }
    finally { setBusy(false); }
  }, [deal, city, type, minPrice, maxPrice, bedrooms, sort]);
  useEffect(() => { void load(); }, [load]);
  useFocusEffect(useCallback(() => { if (user) request<{items: Listing[] }>("/favorites").then(x => setFavorites(x.items.map(i => i.id))).catch(() => {}); }, [user]));
  const toggle = async (id: string) => {
    if (!user) { router.push("/sign-in"); return; }
    const active = favorites.includes(id); setFavorites(active ? favorites.filter(x => x !== id) : [...favorites, id]);
    try { await request(`/favorites/${id}`, { method: active ? "DELETE" : "POST" }); } catch { void load(); }
  };
  return <Page><View style={{ gap: 17 }}>
    <View style={{ paddingTop: 6 }}><Text style={{ color: colors.gold, letterSpacing: 2, fontWeight: "700", fontSize: 11 }}>A PLACE TO CALL YOURS</Text><Heading title="Find your next home" subtitle="Thoughtful homes for sale and rent across Myanmar."/></View>
    <View style={{ backgroundColor: colors.white, borderRadius: 17, borderWidth: 1, borderColor: colors.line, padding: 15, gap: 15 }}>
      <Choice label="I want to" options={dealOptions} value={deal} onChange={setDeal}/>
      <Choice label="City" options={cityOptions} value={city} onChange={setCity}/>
      <Choice label="Property type" options={typeOptions} value={type} onChange={setType}/>
      <View style={{ flexDirection: "row", gap: 10 }}><Field label="Minimum MMK" value={minPrice} onChangeText={setMinPrice} keyboardType="number-pad" style={{ width: 150 }}/><Field label="Maximum MMK" value={maxPrice} onChangeText={setMaxPrice} keyboardType="number-pad" style={{ width: 150 }}/></View>
      <Choice label="Bedrooms" options={[{ label: "Any", value: "" }, { label: "1+", value: "1" }, { label: "2+", value: "2" }, { label: "3+", value: "3" }, { label: "4+", value: "4" }]} value={bedrooms} onChange={setBedrooms}/>
      <Choice label="Sort by" options={[{ label: "Newest", value: "newest" }, { label: "Price: low to high", value: "price_asc" }, { label: "Price: high to low", value: "price_desc" }]} value={sort} onChange={setSort}/>
      <Button title="Search homes" onPress={() => void load()}/>
    </View>
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}><View><Text style={{ color: colors.ink, fontWeight: "700", fontSize: 21 }}>A few good places</Text><Text style={{ color: colors.muted, marginTop: 4 }}>Published homes in Yangon and Mandalay</Text></View><Link href="/(tabs)/saved" asChild><Pressable><Text style={{ color: colors.green, fontWeight: "700" }}>Saved ♡</Text></Pressable></Link></View>
    {busy && !items.length ? <Loading/> : error ? <ErrorMessage>{error}</ErrorMessage> : items.length ? items.map(x => <ListingCard key={x.id} listing={x} saved={favorites.includes(x.id)} onFavorite={() => void toggle(x.id)}/>) : <View style={{ gap: 12 }}><Text style={{ color: colors.muted }}>No homes match those choices. Try another city or type.</Text><Button title="Clear filters" secondary onPress={() => { setDeal("SALE"); setCity(""); setType(""); setMinPrice(""); setMaxPrice(""); setBedrooms(""); setSort("newest"); }}/></View>}
    {page < pages ? <Button title={busy ? "Loading…" : "Load more homes"} disabled={busy} secondary onPress={() => void load(page + 1)}/> : null}
    <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18 }}>Listings and photos may be local sample data and have not been verified.</Text>
  </View></Page>;
}
