import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // ⚠️ IMPORTANT: Décommentez cette ligne UNIQUEMENT pour le build GitHub Pages
  // Remplacez 'NOM-DU-REPO' par le nom exact de votre repository GitHub
  // basePath: "/NOM-DU-REPO",
  images: { unoptimized: true },
};

export default nextConfig;
