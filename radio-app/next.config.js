/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  assetPrefix: './',
  images: {
    unoptimized: true, // Required for static export / local file serving in Electron
  },
}

module.exports = nextConfig
