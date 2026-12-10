import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { Text, View } from "react-native";
import { useSession } from "../../session";
import { Button, Heading, Page, colors } from "../../ui";

export default function AccountScreen() {
  const { user, loading, refresh, signOut } = useSession(); const router = useRouter();
  useFocusEffect(useCallback(() => { void refresh(); }, [refresh]));
  return <Page><Heading kicker="WELCOME TO HAVEN" title={user ? `Hello, ${user.displayName.split(" ")[0]}` : "Your account"} subtitle={user ? `${user.email} · ${user.role.toLowerCase()}` : "Sign in to save homes or manage your property listings."}/>
    {!user && !loading ? <View style={{ gap: 10 }}><Button title="Sign in" onPress={() => router.push("/sign-in")}/><Button title="Create an account" secondary onPress={() => router.push({ pathname: "/sign-in", params: { mode: "register" } })}/></View> : null}
    {user?.role === "OWNER" ? <Button title="Manage my listings" onPress={() => router.push("/owner")}/> : null}
    {user?.role === "ADMIN" ? <Button title="Admin workspace" onPress={() => router.push("/admin")}/> : null}
    {user ? <View style={{ backgroundColor: colors.sage, padding: 17, borderRadius: 14, gap: 7 }}><Text style={{ color: colors.green, fontWeight: "700" }}>Browsing stays open to everyone</Text><Text style={{ color: colors.muted, lineHeight: 20 }}>Your account is used for favorites and property tools. Listing permissions are checked by the Haven API.</Text></View> : null}
    {user ? <Button title="Sign out" secondary onPress={() => signOut().then(() => router.replace("/(tabs)"))}/> : null}
  </Page>;
}
