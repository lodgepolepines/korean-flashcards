// One-time helper to obtain a Spotify REFRESH TOKEN.
//
// You only need to run this once on your own machine. It spins up a tiny
// local server, opens the Spotify login, and prints a refresh token you can
// paste into your GitHub Actions secrets.
//
// Setup:
//   1. Create an app at https://developer.spotify.com/dashboard
//   2. In the app settings, add this Redirect URI:
//        http://127.0.0.1:8888/callback
//   3. Run:
//        SPOTIFY_CLIENT_ID=xxx SPOTIFY_CLIENT_SECRET=yyy node scripts/get-refresh-token.mjs
//   4. Open the printed URL in your browser and approve.
//   5. Copy the refresh token it prints into the SPOTIFY_REFRESH_TOKEN secret.

import http from 'node:http';

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REDIRECT_URI = 'http://127.0.0.1:8888/callback';
const PORT = 8888;
const SCOPE = 'user-read-recently-played';

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET env vars first.');
  process.exit(1);
}

const authUrl =
  'https://accounts.spotify.com/authorize?' +
  new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPE,
  });

console.log('\n1. Open this URL in your browser and approve:\n');
console.log(authUrl + '\n');

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  if (url.pathname !== '/callback') {
    res.writeHead(404).end();
    return;
  }
  const code = url.searchParams.get('code');
  if (!code) {
    res.writeHead(400).end('Missing code');
    return;
  }

  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const data = await tokenRes.json();

  if (data.refresh_token) {
    console.log('\n✅ Success! Your refresh token (save as SPOTIFY_REFRESH_TOKEN):\n');
    console.log(data.refresh_token + '\n');
    res.end('Refresh token printed in your terminal. You can close this tab.');
  } else {
    console.error('\n❌ Failed to get refresh token:', data);
    res.end('Failed — check your terminal.');
  }
  server.close();
});

server.listen(PORT, '127.0.0.1');
