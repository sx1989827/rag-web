import type { NextConfig } from "next";
import { BACKEND_URL } from "./src/lib/backend";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    proxyClientMaxBodySize: '50mb',
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/:path*`
      },
      {
        source: "/ws/:path*",
        destination: `${BACKEND_URL}/ws/:path*`
      }
    ];
  }
};

export default nextConfig;
