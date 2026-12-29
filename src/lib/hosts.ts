export const ROOT = "app4arc.com";

/** Apps whose page is at <slug>.<ROOT>. Each address must also be added in Vercel and to the domain's DNS.
 *  Snipo isn't one of them: snipo.<ROOT> is its web app, kept apart from this site because people's snippets are open there. */
const OWN_ADDRESS = ["clipomac", "tabomac"];

/** Addresses used before. Links to them are sent on to the new ones. */
const OLD_ROOTS = ["app4arc.mahmudulmashrafe.com", "app.mahmudulmashrafe.com"];

/** Pages of the company site. An app can't use these names, since its page would sit at the same address. */
export const TAKEN = ["about", "admin", "api", "apps", "arcs", "contact", "download", "install", "privacy", "s", "scene", "seed", "www"];

/** The address of an app's page. */
export const siteUrl = (slug: string) => OWN_ADDRESS.includes(slug) ? `https://${slug}.${ROOT}` : `https://${ROOT}/${slug}`;

/** Address as people read it. */
export const displayHost = (app: { slug: string }) => siteUrl(app.slug).replace("https://", "");

/** Where a path of the company site is now: "/clipomac/download" is "https://clipomac.<ROOT>/download". */
function current(path: string): string {
  const [, slug, rest] = path.match(/^\/([^/]+)(\/download)?\/?$/) ?? [];
  return slug && OWN_ADDRESS.includes(slug) ? siteUrl(slug) + (rest ?? "") : `https://${ROOT}${path}`;
}

/** Vercel's own address for this site. It shows nothing, so that the site has one address. */
const UNUSED = "app4arc.vercel.app";

/** What to do with a request: refuse it, send it to another address, show an app's page, or none of these. */
export function route(host: string | null, path: string): { gone?: boolean; moved?: string; show?: string } {
  const name = (host || "").toLowerCase().split(":")[0];
  if (name === UNUSED) return { gone: true };
  for (const old of OLD_ROOTS) {
    if (name === old) return { moved: current(path) };
    if (name.endsWith("." + old)) {
      const app = `/${name.slice(0, -old.length - 1)}`;
      return { moved: current(path === "/" ? app : path === "/download" ? app + path : path) };
    }
  }
  if (name === ROOT) {
    const now = current(path);
    return now === `https://${ROOT}${path}` ? {} : { moved: now };
  }
  const app = OWN_ADDRESS.find((slug) => name === `${slug}.${ROOT}`);
  if (!app || path.includes(".")) return {}; // pictures and other files are the same at every address
  if (path === "/") return { show: `/s/${app}` };
  if (path === "/download") return { show: `/s/${app}/download` };
  return { moved: current(path) };
}
