import { useEffect, useState } from "react";
import { Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { request, type Listing } from "../../../api";
import { ListingForm } from "../../../ListingForm";
import { useSession } from "../../../session";
import { ErrorMessage, Heading, Loading, Page } from "../../../ui";

export default function EditListingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); const { user } = useSession(); const [item, setItem] = useState<Listing | null>(null); const [busy, setBusy] = useState(true); const [error, setError] = useState("");
  useEffect(() => { if (user?.role === "OWNER") request<{ listing: Listing }>(`/owner/listings/${id}`).then(x => setItem(x.listing)).catch(e => setError(e instanceof Error ? e.message : "Could not load this listing.")).finally(() => setBusy(false)); else setBusy(false); }, [id, user]);
  return <Page><Heading title="Update your place" subtitle="Your published edits are visible right away."/>{busy ? <Loading/> : error ? <ErrorMessage>{error}</ErrorMessage> : item ? <ListingForm key={item.id} initial={item} listingId={item.id}/> : <Text>Sign in with an Owner account to edit this property.</Text>}</Page>;
}
