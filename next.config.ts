import type { NextConfig } from "next";

// Where the Express back end runs. Vercel sets VERCEL on the sites it builds.
const backendUrl =
  process.env.BACKEND_URL ??
  (process.env.VERCEL ? "https://stracker-two.vercel.app" : "http://localhost:4000");

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Making several roadmaps at once takes minutes; the default is 30 seconds
    proxyTimeout: 600_000,
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
  // Pages from before roadmaps were kept in spaces
  async redirects() {
    return ["/roadmap", "/roadmaps"].map((source) => ({
      source,
      destination: "/spaces",
      permanent: false,
    }));
  },
  cacheComponents: true,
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
