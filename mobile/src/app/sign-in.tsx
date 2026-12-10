import { useState } from "react";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { request } from "../api";
import { useSession } from "../session";
import { Button, Choice, ErrorMessage, Field, Heading, Page, colors } from "../ui";

export default function SignInScreen() {
  const params = useLocalSearchParams<{ mode?: string }>(); const [register, setRegister] = useState(params.mode === "register");
  const [role, setRole] = useState("GUEST"); const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [phone, setPhone] = useState(""); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const { refresh } = useSession(); const router = useRouter();
  const submit = async () => {
    setError(""); setBusy(true);
    try {
      const payload = register ? { displayName: name, email, password, phone: phone || undefined, role } : { email, password };
      await request(register ? "/auth/register" : "/auth/login", { method: "POST", body: JSON.stringify(payload) });
      await refresh(); router.replace("/(tabs)/account");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not sign in."); }
    finally { setBusy(false); }
  };
  return <Page><Heading kicker={register ? "JOIN THE COMMUNITY" : "WELCOME BACK"} title={register ? "Make yourself at home" : "Sign in to Haven"} subtitle={register ? "Create an account to save homes or list a property." : "Your next good place may be waiting."}/>
    {register ? <><Field label="Your name" value={name} onChangeText={setName} autoComplete="name"/><Field label="Phone (optional)" value={phone} onChangeText={setPhone} keyboardType="phone-pad"/><Choice label="Account type" options={[{ label: "Guest", value: "GUEST" }, { label: "Owner", value: "OWNER" }]} value={role} onChange={setRole}/></> : null}
    <View style={{ height: 1 }}/><Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email"/><Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete={register ? "new-password" : "current-password"}/>
    {error ? <ErrorMessage>{error}</ErrorMessage> : null}<Button title={busy ? "Please wait…" : register ? "Create account" : "Sign in"} disabled={busy || !email || !password || (register && !name)} onPress={() => void submit()}/>
    <View style={{ flexDirection: "row", justifyContent: "center", gap: 5, marginTop: 10 }}><Text style={{ color: colors.muted }}>{register ? "Already have an account?" : "New to Haven?"}</Text><Text onPress={() => { setRegister(!register); setError(""); }} style={{ color: colors.green, fontWeight: "700" }}>{register ? "Sign in" : "Create an account"}</Text></View>
    <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 12 }}>Your sign-in is handled by the Haven API using its secure HTTP-only session.</Text>
  </Page>;
}
