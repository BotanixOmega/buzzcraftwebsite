# BuzzCraft Website v3

Production marketing site for BuzzCraft. Next.js 15 (App Router, SSG-first),
Tailwind CSS v4, TypeScript, self-hosted variable fonts via Fontsource.

Positioning: BuzzCraft builds search-visible, AI-ready websites and lead systems
that help South African businesses get found, trusted and chosen.

## Stack

- Next.js 15.4.11 (pinned; 15.5.x had a bundler manifest bug on Vercel in a
  previous BuzzCraft deployment)
- React 19, TypeScript strict
- Tailwind CSS v4 via `@tailwindcss/postcss` (design tokens in `app/globals.css`)
- Fonts: Bricolage Grotesque (display), Instrument Sans (body), Spline Sans Mono
  (eyebrows/labels), all self-hosted from `@fontsource-variable`
- All marketing copy is server-rendered. The only client components are the
  header (mobile menu) and the scorecard form.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Configuration

Every company fact lives in `lib/site.ts`: contact details, WhatsApp deep-link
messages, navigation, tools, case studies, the FOUND framework and social
links. Update there, never inline in pages.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `SCORECARD_WEBHOOK_URL` | Recommended | Where `/api/scorecard` forwards validated leads (Make.com scenario, n8n, Supabase Edge Function, etc.). If unset, the API returns a friendly 503 and the form offers the WhatsApp fallback. Set it in Vercel → Project → Settings → Environment Variables. |

No secrets are committed. Never expose service-role keys in this repo.

## Deploying to Vercel

1. Push this folder to a GitHub repository (e.g. `KeeganG85/buzzcraft-site-v3`).
2. In Vercel: **Add New → Project**, import the repo. Framework preset:
   **Next.js** (auto-detected).
3. Add `SCORECARD_WEBHOOK_URL` under Environment Variables (Production +
   Preview).
4. Deploy, then assign the domains `buzzcraft.co.za` and `www.buzzcraft.co.za`.
   `lib/site.ts` assumes `https://www.buzzcraft.co.za` as canonical; set the
   apex to redirect to www (or flip the config if you prefer apex).
5. After the first deploy, submit `https://www.buzzcraft.co.za/sitemap.xml` in
   Google Search Console.

### Keep the old prompt library working

The live `buzzcraft.co.za/promptlibrary/` is linked from the Tools page. If the
new site replaces the whole domain, make sure that path keeps resolving (either
keep serving the static library from `/public/promptlibrary/` or add a
redirect), otherwise the Tools page ships a dead link.

## Owner checklist before launch (flags raised during the build)

1. **Canonical inbox**: this build uses `info@buzzcraft.co.za` (from the
   published Profit Squeeze PDF). The experimental site used
   `hello@buzzcraft.co.za`. Confirm one, update `lib/site.ts`.
2. **Facebook URL** in `lib/site.ts` is a shared-post link, not a page URL.
   Replace with the permanent page URL.
3. **YouTube** is `null` on purpose. Add the channel URL when it exists.
4. **CZApay case study** has no public link yet. Add one when the site ships.
5. **quickbill.co.za** is linked but blocks automated fetching (robots), so its
   content could not be re-verified at build time. Spot-check the link.
6. **Medium (@buzzcraftza)** is empty and intentionally not linked anywhere.
7. The old site's fabricated case studies (Cornerstone Construction,
   PrecisionWorks, Agri-Direct) were removed and must not return.

## Content rules baked into this site

- No guaranteed rankings, traffic or AI citations anywhere.
- No fabricated testimonials, logos, metrics or awards.
- Sprint pricing (R18,500) is published; the retainer is deliberately not on
  the site (it's offered at the Sprint handover call only).
- POPIA: scorecard consent is split into required-operational and
  optional-marketing checkboxes; privacy policy covers access/deletion via
  email.
