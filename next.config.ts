import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are compressed in the browser before upload, so 4 MB covers 8 photos.
  // Vercel caps a request body at 4.5 MB, so keep this under that.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  poweredByHeader: false,
};

export default nextConfig;
