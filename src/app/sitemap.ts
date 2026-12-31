import type { MetadataRoute } from "next";
import { getCatalog, getVersions } from "@/lib/github";
import { ROOT, siteUrl } from "@/lib/hosts";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const apps = (await getCatalog()).apps.filter((a) => !a.hidden);
  return [
    ...["", "/apps", "/about", "/contact", "/privacy"].map((p) => ({ url: `https://${ROOT}${p}` })),
    // An app's page changes when a new version is out.
    ...(await Promise.all(apps.map(async (a) => ({ url: siteUrl(a.slug), lastModified: (await getVersions(a))[0]?.date })))),
  ];
}
