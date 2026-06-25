/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // @remotion/renderer and @remotion/bundler are Node-only and must not be
  // bundled by Next for the server build.
  experimental: {
    serverComponentsExternalPackages: [
      "@remotion/bundler",
      "@remotion/renderer",
    ],
  },
};

module.exports = nextConfig;
