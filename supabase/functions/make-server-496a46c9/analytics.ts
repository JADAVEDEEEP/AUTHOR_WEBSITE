// First-party, cookie-free visitor analytics.
// Each day is one KV record: stats:YYYY-MM-DD. Visitors are counted with a
// daily salted hash of IP + browser, so no personal data is stored and the
// hash cannot be linked across days.
import * as kv from "./kv_store.tsx";

const MAX_PATHS = 300;
const MAX_REFS = 100;
const MAX_VISITORS = 20000;
const MAX_VIEWS_PER_VISITOR = 300;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp|curl|wget|python|node-fetch/i;

type Day = {
  date: string;
  views: number;
  visitors: number;
  paths: Record<string, number>;
  refs: Record<string, number>;
  devices: Record<string, number>;
};

const today = () => new Date().toISOString().slice(0, 10);

async function visitorHash(ip: string, ua: string, date: string) {
  const salt = (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "salt").slice(-24);
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}|${date}|${ip}|${ua}`));
  return Array.from(new Uint8Array(buf).slice(0, 10)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function cleanPath(raw: unknown) {
  if (typeof raw !== "string" || !raw.startsWith("/")) return null;
  const p = raw.split(/[?#]/)[0].slice(0, 120);
  return /^[\w\-./%]*$/.test(p) ? p : null;
}

function cleanRef(raw: unknown, ownHost: string) {
  if (typeof raw !== "string" || !raw) return "Direct";
  try {
    const h = new URL(raw).hostname.replace(/^www\./, "").slice(0, 80);
    if (!h || h === ownHost) return null;
    if (/google\./.test(h)) return "Google";
    if (/bing\.com$/.test(h)) return "Bing";
    if (/(facebook|fb)\.com$|l\.facebook/.test(h)) return "Facebook";
    if (/instagram\.com$/.test(h)) return "Instagram";
    if (/(t\.co|twitter\.com|x\.com)$/.test(h)) return "X / Twitter";
    if (/whatsapp/.test(h)) return "WhatsApp";
    if (/linkedin\.com$|lnkd\.in$/.test(h)) return "LinkedIn";
    if (/goodreads\.com$/.test(h)) return "Goodreads";
    return h;
  } catch {
    return "Direct";
  }
}

function device(ua: string) {
  if (/ipad|tablet/i.test(ua)) return "Tablet";
  if (/mobi|android|iphone/i.test(ua)) return "Mobile";
  return "Desktop";
}

function bump(map: Record<string, number>, key: string, cap: number) {
  if (key in map || Object.keys(map).length < cap) map[key] = (map[key] || 0) + 1;
  else map["(other)"] = (map["(other)"] || 0) + 1;
}

// deno-lint-ignore no-explicit-any
export function registerAnalytics(app: any, requireAdmin: (h: string | null) => Promise<{ authorized: boolean; error?: string | null }>) {
  // Public: record one page view. Always answers 204 so it never breaks the site.
  // deno-lint-ignore no-explicit-any
  app.post("/make-server-496a46c9/track", async (c: any) => {
    try {
      const ua = c.req.header("user-agent") || "";
      if (!ua || BOT.test(ua)) return c.body(null, 204);
      const body = await c.req.json().catch(() => ({}));
      const path = cleanPath(body.path);
      if (!path) return c.body(null, 204);
      const origin = c.req.header("origin") || "";
      let ownHost = "";
      try { ownHost = new URL(origin).hostname.replace(/^www\./, ""); } catch { /* ignore */ }
      if (/^(localhost|127\.0\.0\.1)$/.test(ownHost)) return c.body(null, 204); // don't count local testing

      const date = today();
      const ip = (c.req.header("x-forwarded-for") || "").split(",")[0].trim();
      const id = await visitorHash(ip, ua, date);

      const vKey = `stats-v:${date}`;
      const seen: Record<string, number> = (await kv.get(vKey)) || {};
      const isNew = !(id in seen);
      if ((seen[id] || 0) >= MAX_VIEWS_PER_VISITOR) return c.body(null, 204);
      if (isNew && Object.keys(seen).length >= MAX_VISITORS) return c.body(null, 204);
      seen[id] = (seen[id] || 0) + 1;

      const dKey = `stats:${date}`;
      const day: Day = (await kv.get(dKey)) || { date, views: 0, visitors: 0, paths: {}, refs: {}, devices: {} };
      day.views += 1;
      bump(day.paths, path, MAX_PATHS);
      if (isNew) {
        day.visitors += 1;
        const ref = cleanRef(body.referrer, ownHost);
        if (ref) bump(day.refs, ref, MAX_REFS);
        bump(day.devices, device(ua), 5);
      }
      await kv.mset([vKey, dKey], [seen, day]);
    } catch (err) {
      console.error("track error:", err);
    }
    return c.body(null, 204);
  });

  // Admin: aggregated stats for the last N days.
  // deno-lint-ignore no-explicit-any
  app.get("/make-server-496a46c9/admin/analytics", async (c: any) => {
    const auth = await requireAdmin(c.req.header("Authorization") || null);
    if (!auth.authorized) return c.json({ error: auth.error || "Admin access required" }, 403);
    const days = [7, 30, 90].includes(Number(c.req.query("days"))) ? Number(c.req.query("days")) : 30;

    const dates: string[] = [];
    const now = Date.now();
    for (let i = days - 1; i >= 0; i--) dates.push(new Date(now - i * 86400000).toISOString().slice(0, 10));
    // One query for all days. Each record carries its own date (mget skips missing keys and keeps no order).
    const records: Day[] = await kv.mget(dates.map((d) => `stats:${d}`));
    const byDate = new Map<string, Day>();
    for (const rec of records) if (rec?.date) byDate.set(rec.date, rec);

    const series = dates.map((d) => ({ date: d, views: byDate.get(d)?.views || 0, visitors: byDate.get(d)?.visitors || 0 }));
    const sum = (k: "paths" | "refs" | "devices") => {
      const out: Record<string, number> = {};
      for (const day of byDate.values()) for (const [key, n] of Object.entries(day[k] || {})) out[key] = (out[key] || 0) + n;
      return Object.entries(out).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }));
    };
    return c.json({
      days,
      totals: { views: series.reduce((a, s) => a + s.views, 0), visitors: series.reduce((a, s) => a + s.visitors, 0) },
      series,
      topPages: sum("paths").slice(0, 10),
      referrers: sum("refs").slice(0, 10),
      devices: sum("devices"),
    });
  });
}
