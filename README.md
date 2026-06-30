# CMA · Claudia Madrigal — real estate template

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Sanity (self-editable listings).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```
`npm run build` needs internet the first time (next/font fetches Google Fonts).

Until you connect Sanity (below), the site shows 5 local placeholder listings, so it
never looks broken. Once a Sanity project ID is set, real listings replace them.

## Connect Sanity (turns this into Claudia's self-editable site)
1. **Create a free Sanity project.** Go to sanity.io, sign up, create a project named
   "CMA — Claudia Madrigal". A `production` dataset is created for you. Copy the **Project ID**.
2. **Allow the local site to talk to Sanity (CORS).** In manage.sanity.io → your project →
   **API → CORS Origins → Add**: `http://localhost:3000`, with **Allow credentials** checked.
   (This is the step first-timers forget; without it the Studio login fails.)
   Add your real domain here too once you deploy.
3. **Set env vars.** Copy `.env.local.example` to `.env.local` and paste your Project ID:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
   NEXT_PUBLIC_SANITY_DATASET="production"
   NEXT_PUBLIC_SANITY_API_VERSION="2026-06-01"
   ```
4. **Open the editor.** `npm run dev`, then go to `http://localhost:3000/studio` and log in
   with the same Sanity account. You'll see the "Propiedad" form.
5. **Add a few real listings with photos** and publish each. Refresh `http://localhost:3000` —
   they now come from Sanity.
6. **Let Claudia edit.** In manage.sanity.io → Members, invite her (free tier = 3 users).
   She logs into `/studio` and manages her own listings.

## Where the per-site values live (what you edit when cloning)
- **lib/site.ts** — agent name, "Asesora/Asesor" label, WhatsApp number, bio, tagline.
- **app/globals.css** — the `@theme` block holds the brand palette (forest green / cream).
- Each agent also gets their **own Sanity project** (its own Project ID in `.env.local`).

## Structure
```
app/
  layout.tsx                 fonts + metadata, lang="es"
  page.tsx                   homepage (server component, fetches listings)
  globals.css                Tailwind v4 + brand @theme + visual classes
  studio/[[...tool]]/        embedded Sanity Studio at /studio
components/                   Header, MobileNav, Hero, FilterBar, PropertyCard,
                             PropertyModal, PropertiesSection, AdvisorSection, Footer,
                             WhatsAppButton, icons
lib/
  types.ts                   Property type
  site.ts                    per-site config
  data.ts                    getProperties() — Sanity when configured, else placeholders
  whatsapp.ts / format.ts    helpers
sanity/
  env.ts client.ts image.ts queries.ts
  schemaTypes/property.ts    the editing form (Spanish, land fields auto-hide)
sanity.config.ts             Studio config
```

## Notes
- ⚠ **WhatsApp number** in lib/site.ts uses `52` + 10 digits. Verify `52` vs `521` before launch.
- The REF code stays hidden in the UI but rides inside the WhatsApp message.
- Photos are hosted on Sanity's CDN; listings with no photo show a styled placeholder.
- Deploy (later): on Cloudflare, set the same env vars and add a deploy hook so the live
  site rebuilds when Claudia publishes.
