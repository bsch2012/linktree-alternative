import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — produces a fully static site in `out/` on `next build`.
  output: "export",

  // GitHub Pages subpath configuration.
  // Update these if you rename the repo or deploy to a custom domain.
  // For a custom domain / Vercel / Netlify, set both to "" / "".
  basePath: "/linktree-alternative",
  assetPrefix: "/linktree-alternative/",

  // `next/image` optimization requires a server; disabled for static export.
  images: { unoptimized: true },
};

export default nextConfig;
