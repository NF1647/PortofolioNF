import type { NextConfig } from "next";
import path from "path";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? process.env.NEXT_PUBLIC_BASE_PATH || "" : "";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export" as const,
        trailingSlash: true,
      }
    : {}),
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: isGithubPages,
  },
  outputFileTracingRoot: path.resolve(__dirname),
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.symlinks = true;
    return config;
  },
};

export default nextConfig;