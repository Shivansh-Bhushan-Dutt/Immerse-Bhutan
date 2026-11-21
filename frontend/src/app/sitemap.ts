import type { MetadataRoute } from "next";
import { paths } from "@/data/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  return paths.filter((path) => !["/privacy/", "/terms/"].includes(path)).map((path) => ({ url: `${base}${path}` }));
}
