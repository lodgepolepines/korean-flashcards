// Build-time fetch of the 3 most recently played Spotify tracks.
//
// This runs in `prebuild` (see package.json). It writes the result to
// app/data/recentlyPlayed.json, which the site imports at build time.
//
// Because meekwarrior.com is a static site, there is no live backend — the
// songs are "frozen" at build time and refreshed by a scheduled GitHub Action
// (see .github/workflows/deploy.yml).
//
// Required environment variables (set as GitHub Actions secrets):
//   SPOTIFY_CLIENT_ID
//   SPOTIFY_CLIENT_SECRET
//   SPOTIFY_REFRESH_TOKEN
//
// If any are missing, or the API call fails, we keep the existing
// recentlyPlayed.json (placeholder) so the build never breaks.

import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = join(__dirname, '..', 'app', 'data', 'recentlyPlayed.json');

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const RECENTLY_PLAYED_URL =
  'https://api.spotify.com/v1/me/player/recently-played?limit=3';

async function getAccessToken(clientId, clientSecret, refreshToken) {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  });
  if (!res.ok) {
    throw new Error(`Token request failed: ${res.status} ${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function getRecentlyPlayed(accessToken) {
  const res = await fetch(RECENTLY_PLAYED_URL, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Recently-played failed: ${res.status} ${await res.text()}`);
  }
  const data = await res.json();
  return (data.items ?? []).map((item) => {
    const track = item.track;
    return {
      name: track.name,
      artist: track.artists.map((a) => a.name).join(', '),
      album: track.album?.name ?? '',
      albumArt: track.album?.images?.[0]?.url ?? '',
      url: track.external_urls?.spotify ?? '',
      playedAt: item.played_at,
    };
  });
}

async function main() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    console.warn(
      '[fetch-spotify] Missing Spotify credentials — keeping existing recentlyPlayed.json.'
    );
    return;
  }

  try {
    const accessToken = await getAccessToken(clientId, clientSecret, refreshToken);
    const tracks = await getRecentlyPlayed(accessToken);

    if (!tracks.length) {
      console.warn('[fetch-spotify] No tracks returned — keeping existing data.');
      return;
    }

    const payload = {
      updatedAt: new Date().toISOString(),
      isPlaceholder: false,
      tracks,
    };
    await writeFile(OUT_PATH, JSON.stringify(payload, null, 2) + '\n');
    console.log(`[fetch-spotify] Wrote ${tracks.length} tracks to recentlyPlayed.json`);
  } catch (err) {
    console.error('[fetch-spotify] Failed to fetch Spotify data:', err.message);
    // Keep whatever is already on disk so the build still succeeds.
    try {
      await readFile(OUT_PATH);
      console.warn('[fetch-spotify] Falling back to existing recentlyPlayed.json.');
    } catch {
      console.error('[fetch-spotify] No existing data file to fall back to!');
      process.exitCode = 1;
    }
  }
}

main();
