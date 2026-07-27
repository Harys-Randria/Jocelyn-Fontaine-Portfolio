import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Avatar GitHub du hero.
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      // Vignettes des articles Medium.
      { protocol: "https", hostname: "cdn-images-1.medium.com" },
      { protocol: "https", hostname: "miro.medium.com" },
    ],
  },
  // Le routage des locales est entièrement géré dans src/proxy.ts.
};

export default nextConfig;
