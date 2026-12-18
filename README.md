# Skylark Beauty Parlour — website

A fast, mobile-first website for **Skylark Beauty Parlour**, Arjunganj, Lucknow.
Customers can browse services, view the gallery, find the parlour on Google Maps
and request an appointment on WhatsApp.

Built with **Vite + React 19 + TypeScript + Tailwind CSS v4**, Lucide icons and
Motion (Framer Motion) for a few subtle animations. Fonts are self-hosted
(Cormorant Garamond + Manrope), so there are no external font requests.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Before going live: fill in the placeholders

Everything the owner may want to change lives in `src/config/`:

| File | What to edit |
| --- | --- |
| `site.ts` | **WhatsApp number** (`whatsappNumber`, e.g. `919876543210`), phone, Instagram, opening times for weekdays |
| `services.ts` | Service names, descriptions and **prices** (`price: null` shows "Price on request") |
| `gallery.ts` | Real photos for the gallery, hero, about and bridal sections |
| `testimonials.ts` | Real customer reviews (set `isPlaceholder: false` to remove the "Sample" label) |

Also update in `index.html`: the canonical URL (once there is a domain), and add
`telephone`/`url` and the weekday opening hours to the JSON-LD block.

### WhatsApp booking

"Book" buttons open a short form (name, service, date, time, optional note). On
submit the site opens WhatsApp with a ready-made message to the parlour. Nothing
is "confirmed" on the website; the parlour confirms the slot in WhatsApp.
While `whatsappNumber` is empty, WhatsApp opens with the message and lets the
user choose the chat, so the demo still works end-to-end.

### Photos

Put photos in `public/images/gallery/` (WebP or JPG, ~1600px on the long side)
and reference them in `src/config/gallery.ts` with their `width` and `height`.
Until then, labelled placeholder tiles are shown.

## Structure

```
src/
  config/      editable business content (site, services, gallery, testimonials)
  components/  reusable UI (Header, Button, Photo, Lightbox, BookingDialog, …)
  sections/    page sections in order (Hero, About, Services, Bridal, Gallery, Testimonials, Visit, Footer)
  lib/         WhatsApp message builder, opening-hours helpers, booking context
```

## Deploy

`npm run build` produces a static site in `dist/`. Host it on Netlify, Vercel,
Cloudflare Pages or GitHub Pages; no server is needed.
