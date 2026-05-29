import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const rootDir = path.resolve(fileURLToPath(new URL(".", import.meta.url)));

const nextConfig: NextConfig = {
  outputFileTracingRoot: rootDir,
  async redirects() {
    return [
      { source: "/landing.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
