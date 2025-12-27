import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Moved from experimental to root as per Next.js 15+ changes
  // Also added the specific IP detected in logs
  // allowedDevOrigins: ["localhost", "192.168.1.89"],
  allowedDevOrigins: ["*"],
};

export default nextConfig;
