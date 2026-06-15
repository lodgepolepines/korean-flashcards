# meekwarrior.com 🐰

A cute, soft little personal site built with [Next.js](https://nextjs.org)
(static export) and deployed to GitHub Pages at **meekwarrior.com**.

The homepage shows my **three most recently played Spotify songs** ♡

## How the Spotify section works

Because this is a fully static site (no live backend), the songs are fetched
**at build time** and baked into the page. A scheduled GitHub Action rebuilds
and redeploys the site **hourly**, so the list stays fresh.

- `scripts/fetch-spotify.mjs` runs before every build (`prebuild`) and writes
  `app/data/recentlyPlayed.json`.
- If Spotify credentials are missing, it keeps the existing JSON (a placeholder),
  so local dev and builds never break.

### One-time Spotify setup

1. Create an app at <https://developer.spotify.com/dashboard>.
2. In the app's settings, add this Redirect URI:
   `http://127.0.0.1:8888/callback`
3. Grab your **Client ID** and **Client Secret**.
4. Get a refresh token by running the helper locally:

   ```bash
   SPOTIFY_CLIENT_ID=xxx SPOTIFY_CLIENT_SECRET=yyy node scripts/get-refresh-token.mjs
   ```

   Open the printed URL, approve, and copy the refresh token it prints.
5. Add three **GitHub Actions secrets** (repo → Settings → Secrets and variables
   → Actions):
   - `SPOTIFY_CLIENT_ID`
   - `SPOTIFY_CLIENT_SECRET`
   - `SPOTIFY_REFRESH_TOKEN`

That's it — the next scheduled build (or a manual "Run workflow") will show your
real songs.

## Custom domain

`public/CNAME` points the site at `meekwarrior.com`. In your DNS, add the
GitHub Pages records for an apex domain (`A` records to GitHub's IPs, plus a
`CNAME` for `www`). Enable GitHub Pages in repo Settings → Pages with the
source set to **GitHub Actions**.

## Local development

```bash
npm install
npm run dev          # http://localhost:3000 (uses placeholder songs)
npm run fetch-spotify # optional: pull real songs (needs env vars)
npm run build        # static export to ./out
```
