import { Tabs } from "expo-router";
import { colors } from "../../ui";

export default function TabLayout() {
  return <Tabs screenOptions={{ headerTitle: "Haven", headerTitleStyle: { color: colors.green, fontWeight: "800", fontSize: 20 }, headerStyle: { backgroundColor: colors.paper }, tabBarActiveTintColor: colors.green, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.line }, tabBarLabelStyle: { fontSize: 11, fontWeight: "600" } }}>
    <Tabs.Screen name="index" options={{ title: "Browse", tabBarLabel: "Browse", tabBarIcon: () => null }}/>
    <Tabs.Screen name="saved" options={{ title: "Saved homes", tabBarLabel: "Saved", tabBarIcon: () => null }}/>
    <Tabs.Screen name="account" options={{ title: "Your account", tabBarLabel: "Account", tabBarIcon: () => null }}/>
  </Tabs>;
}
