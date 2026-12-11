# Media Asset Manifest — The Royal Wedding Edit

All media assets live in `public/assets/wedding/` and are wired cleanly through [`src/config/wedding.config.ts`](src/config/wedding.config.ts) and [`src/config/asset-manifest.ts`](src/config/asset-manifest.ts).

## Summary
- **Client-Supplied Opening Assets (`3` WebP images + `1` MP4 video)**: Approved vertical `9:16` royal opening photography, 8-second envelope opening film, Marathi invitation paper parchment, and carved royal Maratha wada Ganpati sanctuary composition.
- **Generated Originals (`7` WebP images)**: Direct photorealistic assets for Hero, Mata Pujan, Sangeet, Wedding Mandap, Reception, Palace Venue, and Burgundy Velvet Texture.
- **Temporary Editorial Fallbacks (`10` WebP images)**: High-resolution, color-harmonized crops derived cleanly from the verified generated originals above so every scene keeps consistent couple identity and zero broken links.
- **Original Audio (`1` `.m4a` track)**: Synthesized 42-second seamless Raag Yaman ambient tanpura, santoor, and pad loop (100% original, royalty-free).

---

## Visual Assets (`public/assets/wedding/`)

| Slug | File | Dimensions | Size | Status | Scene |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `royal-envelope` | `public/assets/wedding/royal-envelope.webp` | 576×1024 | 146.4 KB | `client-supplied` | Scene 1 — Closed Royal Envelope |
| `royal-envelope-opening` | `public/assets/wedding/royal-envelope-opening.mp4` | 720×1280 | 5296.3 KB | `client-supplied` | Scene 1 — Envelope Opening Video (8.04s) |
| `royal-invitation-paper` | `public/assets/wedding/royal-invitation-paper.webp` | 576×1024 | 166.5 KB | `client-supplied` | Scene 1b — Royal Marathi Invitation Paper |
| `royal-ganpati` | `public/assets/wedding/royal-ganpati.webp` | 576×1024 | 190.9 KB | `client-supplied` | Scene 2 — Divine Ganpati Wada Sanctuary |
| `velvet-texture` | `public/assets/wedding/velvet-texture.webp` | 1024×1024 | 157.7 KB | `generated` | Scene 5 & Scene 9 — Background Velvet Texture |
| `couple-hero` | `public/assets/wedding/couple-hero.webp` | 1344×756 | 148.8 KB | `generated` | Scene 3, 5, 7 — Hero & Canonical Anchor |
| `ceremony-mata-pujan` | `public/assets/wedding/ceremony-mata-pujan.webp` | 1152×864 | 179.8 KB | `generated` | Scene 6 — Mata Pujan |
| `ceremony-sangeet` | `public/assets/wedding/ceremony-sangeet.webp` | 1152×864 | 223.5 KB | `generated` | Scene 6 — Sangeet |
| `ceremony-wedding` | `public/assets/wedding/ceremony-wedding.webp` | 1152×864 | 214.9 KB | `generated` | Scene 6 — Wedding Mandap |
| `ceremony-reception` | `public/assets/wedding/ceremony-reception.webp` | 1152×864 | 187.7 KB | `generated` | Scene 6 — Reception |
| `venue-palace` | `public/assets/wedding/venue-palace.webp` | 1344×756 | 228.8 KB | `generated` | Scene 8 — Wedding Venue |
| `bride-portrait` | `public/assets/wedding/bride-portrait.webp` | 750×1000 | 73.4 KB | `temporary-editorial-fallback` | Scene 4 & 7 — Bride Solo Portrait (cropped from `couple-hero`) |
| `groom-portrait` | `public/assets/wedding/groom-portrait.webp` | 750×1000 | 76.7 KB | `temporary-editorial-fallback` | Scene 4 & 7 — Groom Solo Portrait (cropped from `couple-hero`) |
| `gallery-candid-1` | `public/assets/wedding/gallery-candid-1.webp` | 840×1120 | 133.5 KB | `temporary-editorial-fallback` | Scene 7 — Two-Shot Portrait (cropped from `couple-hero`) |
| `story-1-meeting` | `public/assets/wedding/story-1-meeting.webp` | 1000×750 | 145.9 KB | `temporary-editorial-fallback` | Scene 5 & 7 — First Meeting Heritage Setting (derived from `venue-palace`) |
| `story-2-friendship` | `public/assets/wedding/story-2-friendship.webp` | 1000×750 | 86.3 KB | `temporary-editorial-fallback` | Scene 5 — Friendship to Forever Detail (cropped from `couple-hero`) |
| `story-3-proposal` | `public/assets/wedding/story-3-proposal.webp` | 1000×750 | 121.8 KB | `temporary-editorial-fallback` | Scene 5 & 7 — Candlelit Evening Setting (cropped from `ceremony-sangeet`) |
| `ceremony-mehendi` | `public/assets/wedding/ceremony-mehendi.webp` | 1000×750 | 136.0 KB | `temporary-editorial-fallback` | Scene 6 — Mehendi Botanical Courtyard (derived from `venue-palace`) |
| `ceremony-haldi` | `public/assets/wedding/ceremony-haldi.webp` | 1000×750 | 141.6 KB | `temporary-editorial-fallback` | Scene 6 — Haldi Marigold Detail (derived from `ceremony-mata-pujan`) |
| `gallery-candid-2` | `public/assets/wedding/gallery-candid-2.webp` | 1000×750 | 144.9 KB | `temporary-editorial-fallback` | Scene 7 — Wedding Mandap Architectural Close-up (derived from `ceremony-wedding`) |
| `closing-courtyard` | `public/assets/wedding/closing-courtyard.webp` | 1344×756 | 209.5 KB | `temporary-editorial-fallback` | Scene 10 & 7 — Sunset Palace Courtyard (derived from `venue-palace`) |

## Audio Asset (`public/assets/wedding/audio/`)

| Slug | File | Duration | Size | Status | Description |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `royal-wedding-ambience` | `public/assets/wedding/audio/royal-wedding-ambience.m4a` | 42s loop | 519.0 KB | `synthesized-original` | Original Raag Yaman tanpura, santoor & pad AAC audio (never autoplays) |

---

## Replacing Assets for a Client Wedding
1. Drop your client's `.webp` / `.avif` photos or `.mp4` clips into `public/assets/wedding/`.
2. Update the corresponding image/video paths (`scenes.hero.heroVideo`, `ceremonies[i].video`, `ceremonies[i].image`, `couple.bride.portrait`, etc.) inside [`src/config/wedding.config.ts`](src/config/wedding.config.ts).
3. Replace `public/assets/wedding/audio/royal-wedding-ambience.m4a` (or change `weddingConfig.audio.src`) with any licensed music track.
