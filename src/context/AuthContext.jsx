// Auth context exposing the Supabase session/user and logout; renders children immediately.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { logoutUser } from '../api/auth';

const AuthContext = createContext(null);

// Keeps the site's auth state in sync via supabase.auth.onAuthStateChange.
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);

  // Skip subscription when the client is unavailable; app still renders.
  useEffect(() => {
    if (!supabase) return undefined;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      isLoggedIn: Boolean(session),
      logout: logoutUser,
    }),
    [session]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook for reading auth state in any component.
export function useAuth() {
  return useContext(AuthContext) ?? {};
}
