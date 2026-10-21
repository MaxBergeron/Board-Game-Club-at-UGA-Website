import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

// Removed tailwind css because it was causing issues rendering the navbar css
//turbopack: {
//  rules: {
//    "*.css": {
//      loaders: ["@tailwindcss/turbopack"],
//      as: "*.css",
//    },
//  },
//},

export default nextConfig;
