import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { appAt, ROOT, siteUrl } from "@/lib/hosts";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const own = appAt((await headers()).get("host"));
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: `${own ? siteUrl(own) : `https://${ROOT}`}/sitemap.xml` };
}
