import { useState } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { request, type Listing } from "./api";
import { Button, Choice, ErrorMessage, Field } from "./ui";

const fallbackPhoto = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80";
export function ListingForm({ initial, listingId }: { initial?: Listing; listingId?: string }) {
  const [title, setTitle] = useState(initial?.title ?? ""); const [description, setDescription] = useState(initial?.description ?? "");
  const [transaction, setTransaction] = useState<string>(initial?.transaction ?? "SALE"); const [propertyType, setPropertyType] = useState<string>(initial?.propertyType ?? "APARTMENT");
  const [city, setCity] = useState<string>(initial?.city ?? "YANGON"); const [township, setTownship] = useState(initial?.township ?? ""); const [price, setPrice] = useState(initial ? String(initial.priceMmk) : "");
  const [period, setPeriod] = useState<string>(initial?.rentPeriod ?? "MONTHLY"); const [bedrooms, setBedrooms] = useState(initial?.bedrooms == null ? "" : String(initial.bedrooms)); const [bathrooms, setBathrooms] = useState(initial?.bathrooms == null ? "" : String(initial.bathrooms));
  const [area, setArea] = useState(initial?.areaAmount == null ? "" : String(initial.areaAmount)); const [amenities, setAmenities] = useState(initial?.amenities.join(", ") ?? "");
  const [contactName, setContactName] = useState(initial?.contactName ?? ""); const [contactPhone, setContactPhone] = useState(initial?.contactPhone ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.images[0]?.url ?? fallbackPhoto); const [status, setStatus] = useState<string>(initial?.status === "DRAFT" ? "DRAFT" : "PUBLISHED");
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const router = useRouter();
  const submit = async () => {
    setBusy(true); setError("");
    const payload = { title, description, transaction, propertyType, city, township, priceMmk: Number(price), rentPeriod: transaction === "RENT" ? period : null, bedrooms: bedrooms ? Number(bedrooms) : null, bathrooms: bathrooms ? Number(bathrooms) : null, areaAmount: area ? Number(area) : null, areaUnit: area ? "SQFT" : null, contactName, contactPhone, amenities: amenities.split(",").map(x => x.trim()).filter(Boolean), images: [{ url: imageUrl, altText: `${title} property photo` }], status };
    try { await request(listingId ? `/owner/listings/${listingId}` : "/owner/listings", { method: listingId ? "PATCH" : "POST", body: JSON.stringify(payload) }); router.replace("/owner"); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not save this listing."); }
    finally { setBusy(false); }
  };
  return <View style={{ gap: 14 }}>
    <Field label="Listing title" value={title} onChangeText={setTitle} placeholder="A sunlit apartment in Bahan" maxLength={120}/>
    <Choice label="Offering" options={[{ label: "For sale", value: "SALE" }, { label: "For rent", value: "RENT" }]} value={transaction} onChange={setTransaction}/>
    <Choice label="Property type" options={[{ label: "Apartment", value: "APARTMENT" }, { label: "House", value: "HOUSE" }, { label: "Land", value: "LAND" }, { label: "Commercial", value: "COMMERCIAL" }]} value={propertyType} onChange={setPropertyType}/>
    <Choice label="City" options={[{ label: "Yangon", value: "YANGON" }, { label: "Mandalay", value: "MANDALAY" }]} value={city} onChange={setCity}/>
    <Field label="Township" value={township} onChangeText={setTownship} placeholder="Bahan"/><Field label="Price (MMK)" value={price} onChangeText={setPrice} keyboardType="number-pad"/>
    {transaction === "RENT" ? <Choice label="Rent period" options={[{ label: "Monthly", value: "MONTHLY" }, { label: "Yearly", value: "YEARLY" }]} value={period} onChange={setPeriod}/> : null}
    <View style={{ flexDirection: "row", gap: 10 }}><Field label="Bedrooms" value={bedrooms} onChangeText={setBedrooms} keyboardType="number-pad" style={{ width: 150 }}/><Field label="Bathrooms" value={bathrooms} onChangeText={setBathrooms} keyboardType="number-pad" style={{ width: 150 }}/></View>
    <Field label="Area (square feet)" value={area} onChangeText={setArea} keyboardType="number-pad"/>
    <Field label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={5} textAlignVertical="top" style={{ minHeight: 110 }}/>
    <Field label="Amenities (comma separated)" value={amenities} onChangeText={setAmenities} placeholder="Balcony, Lift, Parking"/>
    <Field label="Contact name" value={contactName} onChangeText={setContactName}/><Field label="Contact phone" value={contactPhone} onChangeText={setContactPhone} keyboardType="phone-pad"/>
    <Field label="Photo URL" value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none"/>
    <Choice label="Save as" options={[{ label: "Publish now", value: "PUBLISHED" }, { label: "Draft", value: "DRAFT" }]} value={status} onChange={setStatus}/>
    {error ? <ErrorMessage>{error}</ErrorMessage> : null}<Button title={busy ? "Saving…" : listingId ? "Save changes" : "Save property"} disabled={busy} onPress={() => void submit()}/>
  </View>;
}
