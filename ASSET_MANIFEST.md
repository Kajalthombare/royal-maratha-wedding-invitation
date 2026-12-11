# Media Asset Manifest — The Royal Wedding Edit

All media assets live in `public/assets/wedding/` and are wired cleanly through [`src/config/wedding.config.ts`](src/config/wedding.config.ts) and [`src/config/asset-manifest.ts`](src/config/asset-manifest.ts).

## Summary
- **Generated Originals (`9` WebP images)**: Direct photorealistic / miniature fine-art assets created for this project.
- **Temporary Editorial Fallbacks (`11` WebP images)**: High-resolution, color-harmonized crops (plus responsive mobile silk flat-lay composition) derived cleanly from the verified generated originals above because the free `image-generator` capacity window hit quota exhaustion (`429 RESOURCE_EXHAUSTED`, reset ~2h43m) and paid generation credits were intentionally not spent without approval. Every fallback keeps 100% consistent couple identity and zero broken links.
- **Original Audio (`1` `.m4a` track)**: Synthesized 42-second seamless Raag Yaman ambient tanpura, santoor, and pad loop (100% original, royalty-free).

---

## Visual Assets (`public/assets/wedding/`)

| Slug | File | Dimensions | Size | Status | Scene |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `envelope-backdrop` | `public/assets/wedding/envelope-backdrop.webp` | 1344×756 | 67.2 KB | `generated` | Scene 1 — Envelope Opening (Desktop) |
| `envelope-backdrop-mobile` | `public/assets/wedding/envelope-backdrop-mobile.webp` | 900×1600 | 63.3 KB | `temporary-editorial-fallback` | Scene 1 — Envelope Opening (Mobile vertical flat-lay derived from `envelope-backdrop`) |
| `velvet-texture` | `public/assets/wedding/velvet-texture.webp` | 1024×1024 | 157.7 KB | `generated` | Scene 1 — Envelope Velvet Texture |
| `ganpati-artwork` | `public/assets/wedding/ganpati-artwork.webp` | 840×1120 | 136.6 KB | `generated` | Scene 2 — Divine Blessings (edge-trimmed to parchment) |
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
