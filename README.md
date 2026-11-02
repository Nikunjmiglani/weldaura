# Weldaura – Next.js + Tailwind rebuild

Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript. Fonts are self-hosted through Fontsource, so there are no runtime requests to Google.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Before it goes live (important)

1. **Self-host the images.** The site currently loads images from the old WordPress folder on weldaura.com. Once this site replaces the old one on that domain, those URLs disappear.
   ```bash
   npm run images                      # downloads everything into public/images
   echo "NEXT_PUBLIC_IMG_BASE=/images" >> .env.local
   ```
2. **Contact form email.** Copy `.env.example` to `.env.local` and fill in the SMTP values. In production the form returns an error (and tells the visitor to use WhatsApp or phone) instead of silently dropping a lead if SMTP is missing.
3. **Confirm the About page counters** in `lib/data.ts` (`STATS`). The old site showed placeholder `0+` values, so the numbers there are stand-ins.
4. **Set `NEXT_PUBLIC_SITE_URL`** to the final domain (sitemap, canonical URLs, Open Graph).
5. **Keep the old URLs working.** Route paths are unchanged: `/about-us`, `/services`, `/solutions`, `/portfolio`, `/contact-us`, `/property/<slug>`, `/status/<slug>`.

## Where things live

| What | Where |
| --- | --- |
| All copy, products, FAQs, contact details | `lib/data.ts` |
| Colours, type scale, buttons, motion | `app/globals.css` |
| Hero spark canvas | `components/SparkField.tsx` |
| Pages | `app/**/page.tsx` |
| Contact endpoint | `app/api/contact/route.ts` |

## Design notes

- Palette is taken from tempered steel: brushed-steel paper, forge ink, and the straw, bronze, violet and blue steel passes through as it is heat-treated (`--color-straw` ... `--color-temper`). Sparks in the hero cool through the same colours.
- Headlines use Big Shoulders Display (signage-style, condensed); body uses Instrument Sans.
- Image plates have a sheared corner (`.plate`), like cut sheet metal.
- Motion: one hero load sequence, the cursor-driven sparks, the tempering rule drawing in, counters on About, plus hover/click responses. `prefers-reduced-motion` turns it all off.
