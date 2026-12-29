export const ROOT = "app4arc.com";

/** Addresses used before. Links to them are sent on to ROOT. */
const OLD_ROOTS = ["app4arc.vercel.app", "app4arc.mahmudulmashrafe.com", "app.mahmudulmashrafe.com"];

/** Pages of the company site. An app can't use these names, since its page would sit at the same address. */
export const TAKEN = ["about", "admin", "api", "apps", "arcs", "contact", "download", "install", "privacy", "s", "scene", "seed"];

/** The new address for a request to an old one: "clipomac.<old root>/download" gives "https://<ROOT>/clipomac/download". */
export function movedUrl(host: string | null, path: string): string | null {
  const name = (host || "").toLowerCase().split(":")[0];
  for (const old of OLD_ROOTS) {
    if (name === old) return `https://${ROOT}${path}`;
    if (name.endsWith("." + old)) {
      const app = `https://${ROOT}/${name.slice(0, -old.length - 1)}`;
      return path === "/" ? app : path === "/download" ? app + path : `https://${ROOT}${path}`;
    }
  }
  return null;
}

/** The address of an app's page on this site. */
export const siteUrl = (slug: string) => `/${slug}`;

/** Address as people read it. */
export const displayHost = (app: { slug: string }) => `${ROOT}/${app.slug}`;
