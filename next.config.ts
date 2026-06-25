import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: "https://mistripoint-backend-1.onrender.com/:path*",
      },
      {
        source: "/worker-api/:path*",
        destination: "https://mistripoint-1.onrender.com/:path*",
      },
    ];
  },
};

export default nextConfig;
