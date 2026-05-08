import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local development network preview origin. Remove or adjust if your LAN/VPN IP changes.
  allowedDevOrigins: ["100.125.161.107"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
