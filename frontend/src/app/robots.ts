import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  return url && !/localhost|127\.0\.0\.1/.test(url)
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/privacy/", "/terms/"] }, sitemap: `${url.replace(/\/$/, "")}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
