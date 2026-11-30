import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/`,
 * которую можно загрузить на любой статический хостинг (без Node.js).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
