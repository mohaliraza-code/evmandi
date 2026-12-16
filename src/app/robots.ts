import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  // NOINDEX=1 on test deployments keeps Google away until launch.
  if (process.env.NOINDEX === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/post-ad/done", "/search"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
