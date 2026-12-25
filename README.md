# Aditya Import-Export — Global Agricultural Trade Portal

Web platform for **Aditya Import-Export** (`import-export-aditya`), featuring an agricultural product showcase, WebP media optimization, a 2.5-second animated shipment/truck loader, a SQLite read-only catalog (`data/catalog.db`), and Vercel deployment configuration.

## Key Features

- **2.5-Second Animated Shipment & Freight Loader**: Combines `public/animations/Shipment.webm` with a GPU-composited (`transform`/`opacity`) inland truck → sea port container ship route bar (`Skip`, `Replay`, and `prefers-reduced-motion` support).
- **WebP-Optimized Photography**: 10 crisp `.webp` images (`public/images/*.webp`) with immutable cache headers in `next.config.ts` and `vercel.json`.
- **SQLite Read-Only Data Layer (`data/catalog.db`)**: Powered by `sql.js` + `data/sql-wasm.wasm` with `outputFileTracingIncludes` in `next.config.ts` so both local Node and Vercel Serverless Functions read cleanly with zero native C++ compilation.
- **7 Agricultural Commodity Categories**: Semi-Husked Coconuts, Basmati & Non-Basmati Rice, Whole & Ground Spices, Graded Pulses & Lentils, Export Cereals & Millets, Fresh Residue-Free Vegetables, and Export-Grade Fresh Fruits.
- **Export RFQ & Corridor Matrix**: Spotlight product carousel, horizontal sliding WebP gallery, GCC/IMEC route map, and validated RFQ request API (`/api/inquiry`, `/api/products`, `/api/health`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## API Endpoints

- `GET /api/products` — Query commodities from `data/catalog.db` (`?category=...&q=...`)
- `GET /api/health` — Verify SQLite read readiness & catalog counts
- `POST /api/inquiry` — Validate buyer export RFQ payloads

## Vercel Deployment

Includes `vercel.json`, `.vercelignore`, and `next.config.ts` tracing for `data/catalog.db` and `data/sql-wasm.wasm`:

```bash
npx vercel
```
