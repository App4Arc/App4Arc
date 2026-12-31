export const ROOT = "app4arc.com";

/** Apps whose page is at <slug>.<ROOT>. Each address must also be added in Vercel and to the domain's DNS.
 *  snipo.<ROOT> belongs to the App4Arc/snipo project, which shows /s/snipo from here as its first page (site/vercel.json there). */
const OWN_ADDRESS = ["clipomac", "tabomac", "snipo"];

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

const hostName = (host: string | null) => (host || "").toLowerCase().split(":")[0];

/** The app whose own address this is, if any. */
export const appAt = (host: string | null) => OWN_ADDRESS.find((slug) => hostName(host) === `${slug}.${ROOT}`);

/** What to do with a request: refuse it, send it to another address, show an app's page, or none of these. */
export function route(host: string | null, path: string): { gone?: boolean; moved?: string; show?: string } {
  const name = hostName(host);
  if (name === UNUSED) return { gone: true };
  if (name === ROOT) {
    if (/^\/snipo(\/|$)/.test(path)) return { show: "/nothing/here" }; // taken away on purpose, without a redirect
    const now = current(path);
    return now === `https://${ROOT}${path}` ? {} : { moved: now };
  }
  const app = appAt(host);
  if (!app || path.includes(".")) return {}; // pictures and other files are the same at every address
  if (path === "/") return { show: `/s/${app}` };
  if (path === "/download") return { show: `/s/${app}/download` };
  return { moved: current(path) };
}
