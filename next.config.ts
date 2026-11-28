import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets you open the dev server from your phone / another device on the home network.
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    // Next 16 caches optimized images for 4 hours by default, so a replaced file kept
    // showing the old picture. Re-check every minute instead.
    minimumCacheTTL: 60,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
