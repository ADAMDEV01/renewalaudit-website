import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Keep Next.js cache components disabled on the Cloudflare Workers runtime. */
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
