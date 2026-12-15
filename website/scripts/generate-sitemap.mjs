// Writes public/sitemap.xml and public/robots.txt before each build.
import { writeFileSync } from 'node:fs';

const site = (process.env.VITE_SITE_URL || 'https://anubhav-author-website.vercel.app').replace(/\/$/, '');
const base = String(process.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const key = process.env.VITE_SUPABASE_ANON_KEY;
const pages = ['/', '/books', '/about'];

let books = [];
if (base && key) {
  try {
    const res = await fetch(`${base}/functions/v1/make-server-496a46c9/books`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (res.ok) books = (await res.json()).books || [];
  } catch (e) { console.warn('sitemap: could not load books:', e.message); }
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const urls = [
  ...pages.map((p) => `<url><loc>${esc(site + p)}</loc></url>`),
  ...books.filter((b) => b?.id).map((b) => `<url><loc>${esc(`${site}/books/${encodeURIComponent(b.id)}`)}</loc>${b.updatedAt ? `<lastmod>${b.updatedAt.slice(0, 10)}</lastmod>` : ''}</url>`),
];
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} URLs`);
