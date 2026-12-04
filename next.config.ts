import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blushbylamims.ng",
      },
    ],
  },
};

export default nextConfig;
