import type { Metadata } from "next";
import { COMPANY, EMAIL, GITHUB, SUMMARY } from "./company";
import { ROOT, siteUrl } from "./hosts";
import type { App, Version } from "./types";

const HOME = `https://${ROOT}`;

type Tags = { title: string; description: string; url: string; image?: string; alt?: string; site?: string };

/** The search and sharing tags of one page. */
export function tags({ title, description, url, image = "/arcs/share.jpg", alt = "App4Arc: four colored arches in a desert", site = COMPANY }: Tags): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_US", siteName: site, title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Search text per app, in the words people search for. An app that isn't listed uses its tagline and description. */
const APPS: Record<string, { title: string; description: string; category: string; systems: string }> = {
  clipomac: {
    title: "ClipoMac: free encrypted clipboard manager for Mac",
    description: "See your clipboard history on Mac and use any earlier copy again. ClipoMac keeps text, images and files encrypted on your Mac. Free, for macOS 13 or later.",
    category: "UtilitiesApplication",
    systems: "macOS 13 or later",
  },
  tabomac: {
    title: "TaboMac: free Alt+Tab window switcher for Mac",
    description: "Switch between open windows on Mac the way Alt+Tab works on Windows, with live window previews in the Dock. Free, for Apple silicon Macs with macOS 14 or later.",
    category: "UtilitiesApplication",
    systems: "macOS 14 or later",
  },
  snipo: {
    title: "Snipo: free text expander for Windows, Mac and Linux",
    description: "Type a short code such as /home and Snipo puts in the whole text, in any app. Your snippets are encrypted and follow you to every computer. Free to download.",
    category: "UtilitiesApplication",
    systems: "Windows 10 or later, macOS 13 or later, Linux",
  },
};

export function appTags(app: App): Metadata {
  const own = APPS[app.slug];
  return tags({
    title: own?.title ?? (app.tagline ? `${app.name}: ${app.tagline}` : app.name),
    description: own?.description ?? (app.description || app.tagline),
    url: siteUrl(app.slug),
    site: app.name,
    ...(own ? { image: `/seed/share-${app.slug}.jpg`, alt: `${app.name}: ${app.tagline}` } : {}),
  });
}

/* ---------- Structured data (schema.org) ---------- */

const full = (path: string) => new URL(path, HOME).href;
const maker = { "@type": "Organization", "@id": `${HOME}/#company`, name: COMPANY, url: HOME };

export const companyData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...maker, logo: full("/arcs/logo.png"), email: EMAIL, description: SUMMARY, sameAs: [GITHUB],
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    },
    { "@type": "WebSite", "@id": `${HOME}/#site`, name: COMPANY, url: HOME, publisher: { "@id": maker["@id"] } },
  ],
};

export function appData(app: App, latest?: Version) {
  const own = APPS[app.slug];
  const url = siteUrl(app.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${url}/#site`, name: app.name, url, publisher: maker },
      {
        "@type": "SoftwareApplication", "@id": `${url}/#app`, name: app.name, url,
        description: own?.description ?? (app.description || app.tagline),
        applicationCategory: own?.category ?? "UtilitiesApplication",
        operatingSystem: own?.systems ?? (app.requirements || undefined),
        softwareRequirements: app.requirements || undefined,
        featureList: app.features.length ? app.features.map((f) => f.split(": ")[0]) : undefined,
        image: app.icon ? full(app.icon) : undefined,
        author: maker,
        // Only for apps we know are free.
        ...(own ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } : {}),
        ...(latest ? { softwareVersion: latest.version, dateModified: latest.date, downloadUrl: `${url}/download`, releaseNotes: app.releasesRepo ? `https://github.com/${app.releasesRepo}/releases` : undefined } : {}),
      },
    ],
  };
}
