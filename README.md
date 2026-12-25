# AD Overseas — Import & Export Trade Portal

Official web platform for **AD Overseas** (*Seamless Trade, Endless Growth*), a Nagpur-headquartered Indian agricultural export-import enterprise established in 2022 and connected to **10,000+ PAN India farmers**, with Middle East hub operations in Dubai via **Valor Associates LLC**.

## Key Features

- **2-Second Ship & Freight Truck Preloader**: GPU-composited (`transform`/`opacity`) 2000ms logistics dispatch animation with skip & replay controls and `prefers-reduced-motion` support, leaving SSR/HTML unblocked underneath.
- **WebP-Optimized Commodity Photography**: All 8 editorial visuals (`public/images/*.webp`) are compressed to lightweight `.webp` (<150 KB each) with long-lived immutable caching headers in `vercel.json`.
- **SQLite Read-Only Data Layer (`data/adoverseas.db`)**: Powered by `sql.js` + `data/sql-wasm.wasm` with `outputFileTracingIncludes` in `next.config.ts` so both local Node and Vercel Serverless Functions read cleanly with zero native C++ compilation.
- **7 Agricultural Commodity Lines**: Semi-Husked Coconuts, Basmati & Non-Basmati Rice, Whole & Ground Spices, Graded Pulses & Lentils, Export Cereals & Millets, Residue-Free Vegetables, and Export-Grade Fresh Fruits.
- **Export RFQ & Global Corridor Matrix**: Interactive product spec drawer, GCC & IMEC transit table, and validated RFQ request workflow (`/api/inquiry`, `/api/products`, `/api/health`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## API Endpoints

- `GET /api/products` — Query commodities from `data/adoverseas.db` (`?category=...&q=...`)
- `GET /api/health` — Verify SQLite read readiness & catalog counts
- `POST /api/inquiry` — Validate buyer export RFQ payloads

## Vercel Deployment

This repository includes `vercel.json`, `.vercelignore`, and `next.config.ts` tracing for `data/adoverseas.db` and `data/sql-wasm.wasm`:

```bash
npx vercel
```

Or connect `https://github.com/nikhilchandurkar/import-export-aditya` directly in the Vercel Dashboard (`Framework: Next.js`, default build `npm run build`).
