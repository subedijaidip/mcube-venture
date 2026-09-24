# Mcube Venture

Venture studio website for Mcube Venture — homepage, about, services, and contact.

## Stack

- [TanStack Start](https://tanstack.com/start) (React + SSR)
- Vite + Nitro
- Tailwind CSS

## Local development

Requires Node.js 20+.

```sh
npm install
npm run dev
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Confirm the framework preset is **TanStack Start** (see `vercel.json`).
4. Keep **Build Command** as `npm run build`.
5. Do **not** set a custom Output Directory — Nitro writes Vercel’s Build Output API to `.vercel/output`.
6. Deploy.

Optional: in the Vercel project, enable **Skew Protection** (Settings → Advanced) so old tabs don’t request deleted asset hashes mid-deploy.

Optional environment variable:

| Name | Purpose |
|------|---------|
| `VITE_SITE_URL` | Canonical site origin for absolute Open Graph URLs, e.g. `https://mcubeventure.com`. If unset, production Vercel URLs are used when available. |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
