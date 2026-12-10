import { Text } from "react-native";
import { useSession } from "../../session";
import { ListingForm } from "../../ListingForm";
import { Heading, Page } from "../../ui";

export default function NewListingScreen() {
  const { user } = useSession();
  return <Page><Heading title="Tell us about your place" subtitle="A few details help people picture their next home."/>{user?.role === "OWNER" ? <ListingForm/> : <Text>Sign in with an Owner account to add a property.</Text>}</Page>;
}
