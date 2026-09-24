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
3. Vercel detects TanStack Start / Nitro automatically.
4. Keep **Build Command** as `npm run build` (default).
5. Deploy.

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
