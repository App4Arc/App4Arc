import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { getCatalog, getVersions } from "@/lib/github";
import { appAt, ROOT, siteUrl } from "@/lib/hosts";

export const dynamic = "force-dynamic";

/** The company site lists every page. An app's own address lists only that app. Snipo's file is in the App4Arc/snipo project. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const own = appAt((await headers()).get("host"));
  const apps = (await getCatalog()).apps.filter((a) => !a.hidden && (!own || a.slug === own));
  return [
    ...(own ? [] : ["", "/apps", "/about", "/contact", "/privacy"]).map((p) => ({ url: `https://${ROOT}${p}` })),
    // An app's page changes when a new version is out.
    ...(await Promise.all(apps.map(async (a) => ({ url: siteUrl(a.slug), lastModified: (await getVersions(a))[0]?.date })))),
  ];
}
