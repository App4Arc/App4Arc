import type { Metadata } from "next";
import { AppList } from "@/components/AppList";
import { Shell } from "@/components/company/Shell";

export const metadata: Metadata = {
  title: "Apps by App4Arc",
  description: "Download ClipoMac (clipboard history for Mac), TaboMac (Alt+Tab window switching for Mac) and Snipo (text shortcuts for Windows, Mac and Linux).",
  alternates: { canonical: "/apps" },
};

export default function Apps() {
  return (
    <Shell at="/apps">
      <div className="wrap page"><h1>Apps</h1><p className="intro">Small apps for Mac, Windows and Linux. All of them are free to download, and each has its own page with an install guide and what it needs to run.</p><AppList full /></div>
    </Shell>
  );
}
