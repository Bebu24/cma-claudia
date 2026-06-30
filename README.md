# CMA · Claudia Madrigal — real estate template

Next.js (App Router) + TypeScript + Tailwind CSS v4. Front-end milestone running on
local placeholder data. Sanity (the self-editing CMS) is the next chunk.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
```
`npm run build` needs internet the first time (next/font fetches Google Fonts).

## Where the per-site values live (this is what you edit when cloning)
- **lib/site.ts** — agent name, "Asesora/Asesor" label, WhatsApp number, bio, tagline.
- **app/globals.css** — the `@theme` block at the top holds the brand palette (forest green / cream).
Change those two and the template is re-skinned for another agent. Nothing else is agent-specific.

## Structure
```
app/
  layout.tsx     fonts (Archivo / Inter / IBM Plex Mono) + metadata, lang="es"
  page.tsx       composes the homepage (server component, fetches data)
  globals.css    Tailwind v4 import + brand @theme + bespoke visual classes
components/       Header, Hero, FilterBar, PropertyCard, PropertyModal,
                  PropertiesSection (client: filters+modal), AdvisorSection, Footer,
                  WhatsAppButton (base-kit CTA), icons
lib/
  types.ts       Property schema (becomes the Sanity document in chunk 2)
  site.ts        per-site config
  data.ts        5 placeholder listings + async getProperties() — swap internals for Sanity later
  whatsapp.ts    wa.me link builder (accent-safe)
  format.ts      MXN price formatting
```

## Notes / TODO
- ⚠ **WhatsApp number** in lib/site.ts uses `52` + 10 digits. Verify `52` vs `521` on a real phone before launch.
- The REF code is intentionally hidden from the UI but rides inside the WhatsApp message.
- All 5 listings, the bio, and every photo are **placeholders** — swap for real content.
- Data flows through `getProperties()` only, so chunk 2 (Sanity) won't touch the components.
