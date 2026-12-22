# CMA Claudia Madrigal

Real estate website for an advisor in León, Mexico. She adds and edits listings herself, without touching code. In Spanish.

## What it includes

- Property grid with filters, and one page per listing with a gallery.
- Sanity Studio at `/studio`, with a form in Spanish. Fields that do not apply to land are hidden.
- WhatsApp buttons that include the reference of the property.
- Sitemap, robots.txt and a preview image for sharing.

The site is exported as static files, so a rebuild is needed for new listings to appear. Without a Sanity project it shows sample listings.

## Run it

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Fill in the Sanity project ID in `.env.local`. `npm run build` writes the site to `out`.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Sanity, Cloudflare Pages.
