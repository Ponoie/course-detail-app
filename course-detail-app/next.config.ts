import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //Allowlist remote thumbnail host
  images: {
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

module.exports = nextConfig;
