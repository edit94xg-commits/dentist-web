# dentist-web

Five dental clinic website demos in one Next.js app. All clinics, people and reviews are fictional.

| Route | Design |
|---|---|
| `/` | Showcase |
| `/premium-dental` | Luxury |
| `/family-dental` | Family |
| `/minimalist-dental` | Editorial, with sample before-and-after |
| `/advanced-dental` | Full clinic, six treatment pages under `/advanced-dental/treatments/…` |
| `/emergency-dental` | Urgent care |
| `/admin` | Staff dashboard (sign-in required) |

## Install

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

Without Supabase values the sites work, but forms answer "not connected" and nothing is saved.

## Supabase

1. Create a project at https://supabase.com.
2. In **SQL Editor**, run `supabase/migrations/202612270001_init.sql` once (`supabase/schema.sql` is the same file).
3. In **Project Settings → API**, copy the Project URL and the anon (or publishable) key.
4. In **Authentication** settings, turn **off** new user sign-ups.

### Create the admin

1. **Authentication → Users → Add user**, with a strong password.
2. In SQL Editor:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

3. Sign in at `/admin/login`.

If a user was created before the SQL ran, delete and re-create that user so it gets a profile.

## Environment variables

| Name | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | for forms and admin | |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | for forms and admin | safe in browsers because of RLS |
| `NEXT_PUBLIC_SITE_URL` | yes in production | your Vercel URL |
| `NEXT_PUBLIC_CLINIC_PHONE` | no | empty shows `+91XXXXXXXXXX` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | no | country code and digits only |
| `NEXT_PUBLIC_CLINIC_ADDRESS` | no | |
| `NEXT_PUBLIC_CLINIC_MAP_QUERY` | no | place name or coordinates |

The service role key is not used. Do not add it. These values are read at build time, so redeploy after changing them.

## Deploy to Vercel

1. https://vercel.com/new → import this repository (framework: Next.js, default settings).
2. Add the environment variables above.
3. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the live URL and redeploy.
4. Check all five routes, send one test request on each, and confirm it appears in `/admin`.

## Security

- Anonymous users have no table access. They can only run `submit_appointment` and `submit_enquiry`.
- Admin access is checked in the page or action and again by Row Level Security. Admins can change only the status column.
- Input is checked with Zod on the client and server, and by database constraints.
- Spam protection: hidden honeypot field, per-IP limit (per server instance), and database limits (3 per phone per hour, 60 overall per 10 minutes).
- Security headers are set in `next.config.ts`. Scripts allow `'unsafe-inline'` so pages can stay static.

Before using this for a real clinic:

- Add a CAPTCHA such as Cloudflare Turnstile. A determined attacker can call the database function with changing phone numbers and fill the global limit.
- Add a privacy notice and consent checkbox, decide how long patient data is kept, and check the law that applies to you.
- Turn on multi-factor sign-in for admins.

## Testing

```bash
npm run lint && npm run typecheck && npm run build
npm run test:unit
npm run test:db    # needs PostgreSQL server binaries
npm run test:e2e   # needs PostgreSQL and `npx playwright install chromium`
```

`test:e2e` uses `tests/support/fake-supabase.mjs`, a local stand-in that runs queries in real PostgreSQL with the same roles and policies. It is **not** real Supabase, so repeat the production checks after deploying.

## Customising

| Change | Where |
|---|---|
| Phone, WhatsApp, address | environment variables |
| Clinic names, time slots | `lib/clinics.ts` |
| Colours and fonts | `app/globals.css`, each route's `layout.tsx` |
| Page content | `app/<site>/page.tsx` |
| Treatments | `lib/treatments.ts` |
| Images | replace files in `public/images/`, then `node scripts/screenshots.mjs` |

The artwork is simple original illustration, not photography. Use licensed photos, and patient images only with documented consent.

Form components follow shadcn/ui conventions but were written by hand, not installed with its CLI.
