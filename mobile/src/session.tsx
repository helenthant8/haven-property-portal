import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { request, type User } from "./api";

type Session = { user: User | null; loading: boolean; refresh: () => Promise<void>; signOut: () => Promise<void> };
const SessionContext = createContext<Session>({ user: null, loading: true, refresh: async () => {}, signOut: async () => {} });

export function SessionProvider({ children }: React.PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    try { const data = await request<{ user: User | null }>("/auth/me"); setUser(data.user); }
    catch { setUser(null); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  const signOut = useCallback(async () => { await request("/auth/logout", { method: "POST" }); setUser(null); }, []);
  const value = useMemo(() => ({ user, loading, refresh, signOut }), [user, loading, refresh, signOut]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
export const useSession = () => useContext(SessionContext);
