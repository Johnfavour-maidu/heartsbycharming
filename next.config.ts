import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/about/story", destination: "/about#story", permanent: true },
      { source: "/about/mission", destination: "/about#mission", permanent: true },
      { source: "/get-involved/volunteer", destination: "/get-involved#volunteer", permanent: true },
      { source: "/get-involved/mentor", destination: "/get-involved#mentor", permanent: true },
      { source: "/get-involved/join", destination: "/get-involved#join", permanent: true },
    ];
  },
  partialPrefetching: true,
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

