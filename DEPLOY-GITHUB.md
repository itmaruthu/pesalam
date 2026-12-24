# Pesalam — GitHub browser deploy (no Netlify/Vercel credits)

## Architecture
- **Browser app:** Expo Web static export → **GitHub Pages** (free, HTTPS, so mic works)
- **Sarvam backend:** `worker/` on **Cloudflare Workers free tier** — GitHub Pages
  is static-only and cannot hold the Sarvam key, so the key lives as a Worker secret.
- **Mobile apps:** same `pesalam-mobile/` code → EAS → App Store / Play Store later.
- **Website later:** `pesalam-next/` reuses the same API.

## One-time setup
1. Create a GitHub repo named exactly `pesalam` (`itmaruthu/pesalam`), push this folder to `main`. The name matters: `app.json` sets `experiments.baseUrl` to `/pesalam` so assets load under the GitHub Pages subpath (verified in a local Expo Web export on 24 Dec 2026). If you rename the repo or add a custom domain, change `baseUrl` to match.
2. Repo → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Deploy the backend once:
   ```bash
   cd worker
   npx wrangler login
   npx wrangler secret put SARVAM_API_KEY   # paste key here only
   npx wrangler deploy                      # note the https://pesalam-api.*.workers.dev URL
   ```
4. Repo → Settings → Secrets and variables → Actions → Variables:
   add `EXPO_PUBLIC_API_URL` = the Worker URL from step 3.
5. Push to `main` (or run the workflow manually). GitHub Actions builds Expo Web
   and publishes to `https://itmaruthu.github.io/pesalam/`.
6. Optional hardening: set `ALLOWED_ORIGIN` in `worker/wrangler.toml` to your
   Pages origin and redeploy the Worker.

## Costs
GitHub Pages + Actions (public repo) and Cloudflare Workers free tier cover the
hackathon and early launch. No Netlify/Vercel credits used. Sarvam usage is
billed from your Indus credits only when voice features are used.

## Custom domain later
Point `pesalam.app` (or similar) DNS to GitHub Pages, add it in Pages settings,
and set the Worker `ALLOWED_ORIGIN` to match.
