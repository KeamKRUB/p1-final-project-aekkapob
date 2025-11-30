import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8888',
        pathname: '/images/**',
      },
    ],
  },
  
  async redirects() {
    return [];
  }
};

export default nextConfig;