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

The site currently uses **free stock photos from [Unsplash](https://unsplash.com/license)**
(in `public/images/stock/`, 1400px + 700px WebP) so the design can be previewed.
They are not photos of the parlour. While any are in use, the gallery and footer
say so and the lightbox credits each photographer.

To use the parlour's own photos, put them in `public/images/gallery/` (WebP or
JPG, ~1400px on the long side) and replace the `stock('…')` entries in
`src/config/gallery.ts` with `src`, `width` and `height`. If you change the hero
photo, also update the preload link in `index.html`. Delete `public/images/stock/`
once nothing uses it.

## Structure

```
src/
  config/      editable business content (site, services, gallery, testimonials)
  components/  reusable UI (Header, Button, Photo, Lightbox, BookingDialog, …)
  sections/    page sections in order (Hero, About, Services, Bridal, Gallery, Testimonials, Visit, Footer)
  lib/         WhatsApp message builder, opening-hours helpers, booking context
```

## Deploy (Vercel)

The site is a static Vite build, and `vercel.json` holds the settings.

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New… → Project**, import `pankaj4636/skylark-website`.
3. Keep the detected settings (Framework: Vite, Build: `npm run build`,
   Output: `dist`) and click **Deploy**.

Every push to `main` redeploys automatically. To use your own domain, add it
under Project → Settings → Domains, then set the canonical URL in `index.html`.

The site can also run from a sub-folder (e.g. GitHub Pages) by building with
`npm run build -- --base=/<folder>/`; image paths follow the base automatically.
