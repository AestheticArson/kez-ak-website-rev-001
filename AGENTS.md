# Alicia Keys Website Overhaul (`ak`) — Project Memory

## Overview
- **Directory**: `/home/droid/Dev/websites/ak` (VM-local `ext4` filesystem)
- **Source Site Overhauled**: `https://www.aliciakeys.com`
- **Stack**: React 19, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), React Router 7, Lucide React

## Commands (Linux VM)
The VM has `node v20.19.2` + `corepack 0.24.0` (no standalone `npm`). Always use `pnpm@9.15.4`:
```bash
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm@9.15.4 install
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm@9.15.4 run dev      # http://localhost:5173
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm@9.15.4 run build
```

## Design System
- **Aesthetic**: Nocturnal luxury editorial (*Lovers Rose* & *Songs in A Minor 25th Anniversary* era)
- **Palette** (`src/index.css`): Obsidian `#09080A`, Velvet `#121015`, Warm Ivory `#F7F3EC`, Muted `#B6ADA4`, Champagne Gold `#D9B37C` / `#F2D5A7`, Smoked Rose `#C66B7D`
- **Typography**: `Cormorant Garamond` (display serif) + `Hanken Grotesk` (body & UI sans)

## Architecture & Files
- `src/data/siteData.js`: All verified official `aliciakeys.com` media URLs (27 assets), 9 studio albums, 16 singles, 6 *World of AK* pillars, 15 *Hell's Kitchen* North American Tour dates (2026–2027), social/store/ticketing links, and 17× GRAMMY® stats.
- `src/pages/HomePage.jsx`: Full-bleed *Lovers Rose* hero, *If I Ain't Got You (with The New York Vocal Collective)* spotlight, *Songs in A Minor (25th Anniversary)* spinning marbled vinyl card, live performance theater banner, album shelf, *World of AK* spreads, studio status + tour preview, legacy stats.
- `src/pages/MusicPage.jsx`: Filterable/searchable discography & singles vault opening `AlbumDrawer`.
- `src/pages/WorldPage.jsx`: Full editorial spreads for *Hell's Kitchen*, *Keys Soulcare*, *GIANTS*, *She Is The Music*, *Keep A Child Alive*, and *Kaleidoscope Dreams Foundation*.
- `src/pages/TourPage.jsx`: Studio status card (*"Currently Cookin' in the Studio"*) + searchable, region-filterable *Hell's Kitchen* tour dates.
- `src/components/`: `Navbar.jsx`, `Footer.jsx`, `VideoModal.jsx` (YouTube `RRpOtwA-1aA`), `LoversRoseModal.jsx`, `AlbumDrawer.jsx`.
