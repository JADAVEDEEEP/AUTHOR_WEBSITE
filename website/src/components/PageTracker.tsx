import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const env = (import.meta as any).env;
const endpoint = `${String(env.VITE_SUPABASE_URL || '').replace(/\/$/, '')}/functions/v1/make-server-496a46c9/track`;
const key = String(env.VITE_SUPABASE_ANON_KEY || '');

/** Sends one cookie-free page view per route change. Failures are ignored. */
export function PageTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    if ((navigator as any).webdriver || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    const referrer = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : '';
    fetch(endpoint, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify({ path: pathname, referrer }),
    }).catch(() => {});
  }, [pathname]);
  return null;
}
