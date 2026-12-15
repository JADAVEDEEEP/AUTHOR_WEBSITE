import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createClient, type Session } from '@supabase/supabase-js';

const env = (import.meta as any).env;
const url = String(env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const key = String(env.VITE_SUPABASE_ANON_KEY || '');

/** One Supabase client for the whole site. The session (a signed JWT) is kept and refreshed by supabase-js. */
export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
});

export type Reader = { id: string; email: string; name: string; role: string; membershipActive?: boolean };

type AuthState = {
  session: Session | null;
  reader: Reader | null;
  loading: boolean;
  /** True only when this session was opened with an emailed code (JWT amr claim). */
  otpVerified: boolean;
  recovering: boolean;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
};

const Ctx = createContext<AuthState | null>(null);

/** Calls the server with the user's JWT. The server verifies the token before answering. */
export async function apiFetch(path: string, init: RequestInit = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const res = await fetch(`${url}/functions/v1/make-server-496a46c9${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${token || key}`, ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || 'Request failed');
  return body;
}

/** Reads the sign-in methods (amr) from the signed JWT. A session counts as verified only if a code was used. */
export function sessionUsedCode(s: Session | null) {
  if (!s) return false;
  try {
    const part = s.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(part.padEnd(part.length + ((4 - (part.length % 4)) % 4), '=')));
    return (payload.amr || []).some((m: any) => ['otp', 'recovery', 'magiclink', 'email/signup'].includes(m?.method));
  } catch { return false; }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [reader, setReader] = useState<Reader | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovering, setRecovering] = useState(false);

  async function loadReader(s: Session | null) {
    if (!s) { setReader(null); return; }
    try { setReader((await apiFetch('/auth/me')).user); } catch { setReader(null); }
  }

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session);
      await loadReader(data.session);
      if (active) setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      if (event === 'PASSWORD_RECOVERY') setRecovering(true);
      setSession(s);
      // Defer the server call so it never runs inside the auth lock.
      setTimeout(() => loadReader(s), 0);
    });
    return () => { active = false; sub.subscription.unsubscribe(); };
  }, []);

  const value: AuthState = {
    session, reader, loading, recovering, otpVerified: sessionUsedCode(session),
    signOut: async () => { await supabase.auth.signOut(); setReader(null); setRecovering(false); },
    refresh: () => loadReader(session),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}
