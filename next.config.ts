import type { NextConfig } from "next";

// Static pages carried over from the Hostinger site. Their live URLs end in "/",
// so keep both forms working without a redirect.
const STATIC_PAGES = [
  "/blog/electric-bike-price-pakistan-lithium-vs-lead-acid",
  "/blog/ev-software-manufacturers-showrooms-dealers-pakistan",
  "/ev-softwares",
  "/ev-car-price-calculator",
];

const nextConfig: NextConfig = {
  // Photos are compressed in the browser before upload, so 4 MB covers 8 photos.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  // Scooty shares the E-Bike category, so old scooty links land there.
  async redirects() {
    return [
      { source: "/e-scooty", destination: "/e-bikes", permanent: true },
      { source: "/e-scooty/", destination: "/e-bikes", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: STATIC_PAGES.flatMap((p) => [
        { source: p, destination: `${p}/index.html` },
        { source: `${p}/`, destination: `${p}/index.html` },
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
