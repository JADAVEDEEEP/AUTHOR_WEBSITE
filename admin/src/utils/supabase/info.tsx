const env = (import.meta as any).env;
export const supabaseUrl = String(env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
export const publicAnonKey = String(env.VITE_SUPABASE_ANON_KEY || '');
if (!supabaseUrl || !publicAnonKey) throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in admin/.env.local');
export const apiBase = `${supabaseUrl}/functions/v1/make-server-496a46c9`;
