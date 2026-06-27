import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: false,
  output: 'standalone',
  images: {
    minimumCacheTTL: 900,
    // unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bavinkala.storage.c2.liara.space',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },
};

export default nextConfig;
