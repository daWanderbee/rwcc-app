import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel's image optimizer returns 402 once the plan's quota is spent, which
  // broke every uncached image (the plate badge first). public/images is
  // pre-shrunk instead, so serve the files as they are.
  images: { unoptimized: true },
};

export default nextConfig;
