/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Build tetap berhasil meski ada eslint warning
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Build tetap berhasil meski ada ts warning minor
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig
