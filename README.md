# Anubhav Raval — Author Studio / integration milestone 1

Based on the two supplied Figma Make exports, not a rewrite in Next.js. The apps remain separate so their existing styling and component trees do not collide. Both use the same Supabase Edge Function and existing KV database.

## What changed
- Public homepage and catalogue read live books; book-detail routes use the actual book ID, with artwork views, synopsis, excerpt, publisher/ISBN/language, credit, Goodreads and retailer links.
- Admin Books Manager supports six publication stages, structured retailer rows, artwork URLs, featured selection and metadata. No JSON editing required. Private and archived books are excluded by the server, not just hidden by React. Old records with no status remain private until reviewed.
- Settings includes a public author profile form; the About page and footer read that profile. Original About and footer design files are retained as references. Removed mock book reviews and publication claims from live paths. Analytics shows a pending-integration notice rather than fabricated metrics.
- Separate Vite ports 3000/3001. BrowserRouter for public clean URLs; production host must rewrite unknown paths to index.html. Admin remains HashRouter.
- Registration, new payment intents and new order creation disabled deliberately. Original story, shop, membership, contact and newsletter designs are kept but unavailable in production routes. Optional `VITE_ENABLE_DEMO_PAGES=true` only enables those designs in development. Other existing admin modules are retained; they are not certified production-ready. Marketing/SEO/offers still require persistence/validation work.
- Client Supabase URL and legacy anon JWT supplied via environment rather than the source. Never put service-role credentials into a VITE variable.

## Before running
1. Extract into a NEW folder; do not overwrite the original two projects.
2. Use Node.js 22+ and npm. Use your existing Supabase project only after backing it up. For initial testing, a separate Supabase project is preferred. No live project has been accessed or changed.
3. Obtain the project URL and **legacy anon JWT** in Supabase. Copy `.env.example` to `.env.local` in BOTH `website` and `admin`; fill in the same values. Keep `VITE_ENABLE_DEMO_PAGES=false`. This release uses the legacy anon JWT with the existing gateway convention; a newer publishable key is not a drop-in substitute for the Authorization header.
4. Review the SQL migration in `supabase/migrations`. It creates the KV table if missing, enables RLS, and revokes direct browser access (anon/authenticated); service-role access remains. Apply only after backup, and verify other clients do not rely on direct table access. No data rows are deleted. For a test project, run this migration in SQL Editor.
5. Deploy the changed Edge Function to the SAME test project. The root `supabase/functions/make-server-496a46c9` is the canonical deployable copy; the duplicate in `admin/src/supabase/functions/server` is retained from the export and should not be deployed separately. From this root, with the Supabase CLI already installed and authenticated:

```bash
supabase login
supabase link --project-ref YOUR_TEST_PROJECT_REF
supabase functions deploy make-server-496a46c9
```

The Supabase-managed server env variables `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_ANON_KEY` must be available to the Edge Function. Do not copy secret keys to the browser. Confirm /health with anon JWT before testing clients. Do not disable JWT verification to bypass authorization errors.

6. If using a fresh project, create your own confirmed user in Authentication > Users, then create the admin KV record through the trusted SQL editor, substituting the actual user UUID and your admin email. If you have an existing admin record, keep it; do not recreate or overwrite it.

```sql
insert into public.kv_store_496a46c9 (key,value)
values ('user:YOUR_AUTH_UUID', jsonb_build_object('id','YOUR_AUTH_UUID','email','YOUR_ADMIN_EMAIL','name','Anubhav Raval','role','admin','membershipActive',false,'membershipExpiry',null))
on conflict (key) do nothing;
```

Disable public signups in Supabase Auth settings if you want an admin-only author site. Account registration is disabled in this release's UI and Edge route but Auth settings control direct Auth API signups.

## Local development
Terminal 1:

```bash
cd website
cp -n .env.example .env.local
# edit .env.local first
npm install
npm run dev
```

Terminal 2, starting from the project root:

```bash
cd admin
cp -n .env.example .env.local
# edit .env.local first
npm install
npm run dev
```

Public: http://localhost:3000 ; admin: http://localhost:3001/#/login. Existing admin login is required. Vite ports are strict so port conflicts are reported instead of silently shifting.

## Acceptance checks
- Create a private draft book in the admin; confirm it is listed there but not on homepage, catalogue or direct public book URL.
- Change status to upcoming and refresh the public page; verify the book appears under that filter. Add a real retailer link and confirm it is correct. Add front/back/spine/wrap images via public HTTPS URLs and verify proportions.
- Mark a book featured, refresh the homepage; archive it and check the public list and direct URL no longer expose it. Multiple featured selections are permitted; the first returned book wins, so keep only one featured for now.
- Edit public profile in Settings; confirm About and footer. Only publish information intended to be public.
- Try public and non-admin mutation requests; verify they are rejected. Confirm checkout and registration are disabled. Verify direct anon DB reads fail with the reviewed migration.
- Run `npm run build` in both apps. For hosting, configure public SPA fallback and check links, mobile layout and authentication. SSR/prerendering, sitemap and canonical metadata remain outstanding for strong SEO.

## Tests and limits
Six isolated tests of server book/profile validation passed, and TS/TSX syntax transpilation passed. To reproduce validation tests with TypeScript installed in the root: `npm install --no-save typescript && node --test tests/catalog.test.cjs`. This is not a full type check, dependency build, browser or live Supabase integration test. The original source includes many version-qualified Figma imports resolved by Vite aliases. The full npm installation was not possible in the sandbox. Image uploads, journal, art gallery, newsletter delivery, analytics, page/theme builder and hardened direct commerce are future milestones, not implemented here. Book images currently use public URLs, not a storage uploader. Do not deploy publicly until the acceptance and security checks pass. Legacy documentation under admin/src is kept as reference and may describe superseded routes.
