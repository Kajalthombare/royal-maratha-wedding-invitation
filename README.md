# The Royal Wedding Edit — Royal Maharashtrian Wedding Invitation

Crafted by **Kaamanti Enterprises** (`royal-maratha-wedding-invitation`).

A luxury, interactive, bilingual (English & मराठी) digital wedding invitation built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP ScrollTrigger**, and native modern web standards (`Temporal`, `<dialog closedby="any">`, CSS Scroll-Driven Parallax, Scroll-Snap Carousels, `:user-invalid`).

> **Demonstration Notice**: All couple names, parent names, dates, ceremonies, and venue (`Rajwada Heritage Palace, Pune`) in the default configuration are **fictional demonstration details**.

---

## Quick Customisation for Client Weddings

All editable invitation data lives in a single file:

- [`src/config/wedding.config.ts`](src/config/wedding.config.ts)

You can replace:
- **Theme colours** (`theme.burgundy`, `theme.gold`, `theme.ivory`, `theme.champagne`, `theme.emerald`, `theme.ink`)
- **Bride & Groom names, parent names & portraits** (`couple.bride`, `couple.groom`)
- **Opening Marathi text, Ganpati Shloka & Closing Marathi blessing** (`openingMarathiLines`, `scenes`)
- **Wedding date & Muhurat in `Asia/Kolkata`** (`wedding.dateISO`, `wedding.muhuratTime`)
- **Love story milestones** (`loveStory`)
- **6 ceremonies** (`ceremonies` — titles in Marathi & English, dates/times, dress codes, colour swatches, photography/video)
- **Photo gallery album** (`gallery`)
- **Verified venue address & Google Maps URL** (`venue.verifiedAddress`, `venue.googleMapsUrl`)
- **WhatsApp RSVP phone number** (`rsvp.whatsappNumber` — leave `null` for local demo preview)
- **Background music file** (`audio.src`)

All media assets live in `public/assets/wedding/` and are inventoried in [`ASSET_MANIFEST.md`](ASSET_MANIFEST.md).

---

## Local Development & Verification

```bash
npm install
npm run dev
```

Verify types, linting, and static production export:

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` outputs a pure static site to `out/` (`output: 'export'`, `images: { unoptimized: true }`).

---

## Static Deployment to Render

A ready-to-use [`render.yaml`](render.yaml) Blueprint is included for zero-database Render Static Site deployment:

1. **Option A — Blueprint (`render.yaml`)**:
   - Push the `royal-maratha-wedding-invitation` folder to a GitHub or GitLab repository.
   - In the Render Dashboard, choose **New + → Blueprint**, connect your repository, and Render will automatically configure the Static Site (`npm ci && npm run build`, publish path `out`, `NODE_VERSION=22`, and cache/security headers).
2. **Option B — Manual Static Site**:
   - In the Render Dashboard, choose **New + → Static Site** and connect your repository.
   - **Build Command**: `npm ci && npm run build`
   - **Publish Directory**: `out`
   - **Environment Variables**: `NODE_VERSION=22` (plus optional `NEXT_PUBLIC_SITE_URL` if using a custom domain; otherwise Render's `RENDER_EXTERNAL_URL` is used automatically for OpenGraph previews).
   - No database or backend service is required.

---

## Static Deployment to Vercel

1. Ensure [`src/config/wedding.config.ts`](src/config/wedding.config.ts) has your client's approved details, venue address, and WhatsApp RSVP number (or leave in Demo mode).
2. Deploy with the Vercel CLI or connect the repository in the Vercel Dashboard:
   - **Framework Preset**: `Next.js`
   - **Build Command**: `npm run build`
   - **Output Directory**: `out` (Next.js static export)
   - No database or environment variables are required.
