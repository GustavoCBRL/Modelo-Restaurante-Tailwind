import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.prazeresdamesa.com.br',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
