/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages serves the static export from /out.
  output: 'export',
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
};

module.exports = nextConfig;
