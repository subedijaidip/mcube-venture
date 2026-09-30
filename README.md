# Mcube Venture

Venture studio website for Mcube Venture — homepage, about, services, and contact.

## Stack

- [TanStack Start](https://tanstack.com/start) (React + SSR)
- Vite + Nitro
- Tailwind CSS

## Local development

Requires Node.js 22 (pinned in `.node-version`, which Cloudflare's build image also reads).

```sh
npm install
npm run dev
```

## Deploy to Cloudflare Pages

The build uses Nitro's `cloudflare-pages` preset (see `vite.config.ts`). It writes a Pages-ready `dist/` folder: static files plus a `_worker.js` that server-renders every page, along with `_routes.json` and `_headers`. Project settings (compatibility date and the `nodejs_compat` flag) live in `wrangler.jsonc`.

**Git integration (recommended)**

1. Push this repo to GitHub.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repo.
3. Build settings:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy, then add `mcubeventure.com` under **Custom domains**.

**From your machine**

```sh
npx wrangler login
npm run deploy
```

Optional environment variable:

| Name | Purpose |
|------|---------|
| `VITE_SITE_URL` | Canonical site origin for absolute canonical and Open Graph URLs. Defaults to `https://mcubeventure.com`. |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build for Cloudflare Pages (`dist/`) |
| `npm run preview:cf` | Build, then serve it locally in the Cloudflare Pages runtime |
| `npm run deploy` | Build and deploy to Cloudflare Pages with Wrangler |
