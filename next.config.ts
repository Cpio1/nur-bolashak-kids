import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/`.
 *
 * basePath берётся из NEXT_PUBLIC_BASE_PATH:
 *   - GitHub Pages (cpio1.github.io/nur-bolashak-kids) → "/nur-bolashak-kids" (задаёт workflow)
 *   - собственный домен / обычный хостинг / локально → "" (переменная не задана)
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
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
