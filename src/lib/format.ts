import type { AppFile } from "./types";

export function size(bytes: number) {
  if (bytes < 1e6) return `${Math.max(1, Math.round(bytes / 1e3))} KB`;
  if (bytes < 1e9) return `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB`;
  return `${(bytes / 1e9).toFixed(1)} GB`;
}

export function date(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });
}

/** What to call a file's button when there are several files, such as "Linux (.deb)" beside "Linux (.rpm)". */
export function fileLabel(file: AppFile, all: AppFile[]): string {
  const p = platform(file);
  if (!p || all.filter((f) => platform(f) === p).length === 1) return p;
  const ending = (f: AppFile) => f.name.match(/\.[a-z]+$/i)?.[0].toLowerCase() ?? "";
  const own = ending(file);
  return own && all.filter((f) => platform(f) === p && ending(f) === own).length === 1 ? `${p} (${own})` : "";
}

export function platform(file: AppFile): string {
  const n = file.name.toLowerCase();
  if (/\.(dmg|pkg)$/.test(n) || /mac|darwin/.test(n)) return "Mac";
  if (/\.(exe|msi|msix)$/.test(n) || /win(dows|32|64)/.test(n)) return "Windows";
  if (/\.(apk|aab)$/.test(n)) return "Android";
  if (/\.(appimage|deb|rpm|flatpak|snap)$/.test(n) || /linux/.test(n)) return "Linux";
  return "";
}
