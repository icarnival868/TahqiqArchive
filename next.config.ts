import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The library can be served from the committed snapshot, so a database is optional.
  // Trace the snapshot into the server bundle so it travels with the deployment.
  outputFileTracingIncludes: {
    "/**": ["./data/library/**/*"],
  },
  // Vercel packages the functions itself, even if an old Docker flag is still set.
  output: process.env.VERCEL !== "1" && process.env.DOCKER_BUILD === "1" ? "standalone" : undefined,
  poweredByHeader: false,
};

export default nextConfig;
