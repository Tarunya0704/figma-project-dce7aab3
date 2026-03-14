/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // Generates static HTML in out/ — enables fast file:// preview
  images: {
    unoptimized: true, // Required for static export with next/image
  },
}

module.exports = nextConfig
