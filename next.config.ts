// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Tell Next.js to ignore these packages during client bundling
  serverExternalPackages: ['@prisma/client', 'pg'],
  
  // Whitelist external image domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
};

export default nextConfig;