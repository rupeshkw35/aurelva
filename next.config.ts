import type { NextConfig } from "next";
import content from "./data/content.json";

const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  redirects() {
    return Object.entries(content.resort.routes).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
