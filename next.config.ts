import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // ⚠️ IMPORTANT: Changez "minutor_next" si votre repo a un nom différent
  basePath: "/minutor_next",
  images: { unoptimized: true },
};

export default nextConfig;
