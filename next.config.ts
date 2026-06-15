import type { NextConfig } from "next";

// meekwarrior.com is served from the apex of a custom domain on GitHub Pages,
// so there is no basePath / assetPrefix (the site lives at "/").
const nextConfig: NextConfig = {
  output: 'export', // Static export for GitHub Pages
  trailingSlash: true, // Helps with GitHub Pages routing
  reactStrictMode: true,
  images: {
    unoptimized: true, // Required for static export
  },
};

module.exports = nextConfig;
