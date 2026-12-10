import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SessionProvider } from "../session";
import { colors } from "../ui";

export default function RootLayout() {
  return <SessionProvider><StatusBar style="dark"/><Stack screenOptions={{ headerStyle: { backgroundColor: colors.paper }, headerTintColor: colors.ink, headerTitleStyle: { fontWeight: "700" }, contentStyle: { backgroundColor: colors.paper } }}>
    <Stack.Screen name="(tabs)" options={{ headerShown: false }}/>
    <Stack.Screen name="listing/[id]" options={{ title: "Home details", headerBackTitle: "Browse" }}/>
    <Stack.Screen name="sign-in" options={{ title: "Your account", presentation: "modal" }}/>
    <Stack.Screen name="owner/index" options={{ title: "My listings" }}/>
    <Stack.Screen name="owner/new" options={{ title: "Add a property" }}/>
    <Stack.Screen name="owner/edit/[id]" options={{ title: "Edit listing" }}/>
    <Stack.Screen name="admin" options={{ title: "Admin workspace" }}/>
  </Stack></SessionProvider>;
}
