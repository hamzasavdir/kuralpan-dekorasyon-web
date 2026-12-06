import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statik site: her sayfa ayrı HTML, Node sunucusu gerekmez (site/PLAN.md "Teknik yığın").
  output: "export",
  // /hizmetler/ → hizmetler/index.html: paylaşımlı Apache hostingde .htaccess'siz çalışır.
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
