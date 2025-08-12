/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/best-website-design-company-in-dubai',
  assetPrefix: '/best-website-design-company-in-dubai/',
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.simpleicons.org',
      },
    ]
  },
};

export default nextConfig;
