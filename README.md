# Cornerstone Integrated Farm Management

A React + TypeScript + Vite farm operations dashboard for livestock, dairy, animal health, breeding, feed and inventory, finance, sales, and staff records. Currency: UGX.

## Stack
- React 19 + TypeScript
- Vite
- Supabase Auth and PostgreSQL
- Tailwind CSS configuration and custom CSS
- lucide-react icons

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deployment
Project root: repository root. Build command: `npm run build`. Output directory: `dist`.

The frontend currently connects to the Cornerstone farm Supabase project using a browser-safe publishable key. Never put a Supabase service-role key or other private secret in frontend code or GitHub. Keep Row Level Security enabled and review policies before production use.

## Current release scope
Includes authentication screens, farm workspace setup, livestock records, milk production, health records, breeding, feed/inventory, finance, sales, staff, dashboard summaries, search and CSV export.

Not yet implemented in this release: full record editing/deletion, staff invitations, customer management, PDF receipts, and advanced reporting.

## Source
Application source exported from the AppDeploy snapshot used for the Cornerstone Farm app.
