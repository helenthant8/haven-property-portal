import { Tabs } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../ui";

function TabIcon({ name, color }: { name: "browse" | "saved" | "account"; color: string }) {
  return <View style={styles.iconFrame}>
    {name === "browse" ? <Text style={[styles.glyph, { color }]}>⌂</Text> : null}
    {name === "saved" ? <Text style={[styles.glyph, { color }]}>♡</Text> : null}
    {name === "account" ? <View style={styles.personIcon}>
      <View style={[styles.personHead, { borderColor: color }]}/>
      <View style={[styles.personBody, { borderColor: color }]}/>
    </View> : null}
  </View>;
}

export default function TabLayout() {
  return <Tabs screenOptions={{ headerTitle: "Haven", headerTitleStyle: { color: colors.green, fontWeight: "800", fontSize: 20 }, headerStyle: { backgroundColor: colors.paper }, tabBarActiveTintColor: colors.green, tabBarInactiveTintColor: colors.muted, tabBarStyle: { backgroundColor: colors.white, borderTopColor: colors.line }, tabBarLabelStyle: { fontSize: 11, fontWeight: "600" } }}>
    <Tabs.Screen name="index" options={{ title: "Browse", tabBarLabel: "Browse", tabBarIcon: ({ color }) => <TabIcon name="browse" color={color}/> }}/>
    <Tabs.Screen name="saved" options={{ title: "Saved homes", tabBarLabel: "Saved", tabBarIcon: ({ color }) => <TabIcon name="saved" color={color}/> }}/>
    <Tabs.Screen name="account" options={{ title: "Your account", tabBarLabel: "Account", tabBarIcon: ({ color }) => <TabIcon name="account" color={color}/> }}/>
  </Tabs>;
}

const styles = StyleSheet.create({
  iconFrame: { width: 24, height: 24, alignItems: "center", justifyContent: "center" },
  glyph: { fontSize: 23, lineHeight: 24, textAlign: "center" },
  personIcon: { width: 20, height: 22, alignItems: "center", justifyContent: "flex-end", gap: 2 },
  personHead: { width: 8, height: 8, borderWidth: 1.8, borderRadius: 4 },
  personBody: { width: 17, height: 9, borderWidth: 1.8, borderBottomWidth: 0, borderTopLeftRadius: 9, borderTopRightRadius: 9 },
});
