# Agent notes

This is the Mcube Venture marketing site (TanStack Start + Vite + Nitro).

Deploy target: **Cloudflare Pages**, via Nitro's `cloudflare-pages` preset (`vite.config.ts`) and `wrangler.jsonc`. Build output is `dist/`. Do not reintroduce Lovable-specific packages, CDN asset proxies, or Vercel-specific config unless explicitly requested.

Server code runs on Cloudflare Workers: avoid Node-only APIs (filesystem access, native modules) in anything that renders on the server.
