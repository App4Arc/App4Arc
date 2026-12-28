"use client";
import { useEffect, useState } from "react";
import { Steps } from "@/components/Steps";

const GUIDES = {
  Windows: [
    "Open the Snipo-Setup file you downloaded.",
    "Windows warns about an unknown publisher, because Snipo isn't signed with a paid certificate yet. Choose More info, then Run anyway.",
    "Snipo installs and opens. Create an account, or sign in if you have one.",
    "Add a snippet, then type its shortcut in any app.",
  ],
  Mac: [
    "Open the Snipo DMG, drag Snipo to Applications and open it from there.",
    "Apple hasn't checked Snipo, so macOS blocks it the first time. Go to System Settings, then Privacy & Security, scroll down and click Open Anyway.",
    "Allow Snipo to type in other apps. macOS 13 to 26 calls this Accessibility, and macOS 27 calls it Device Control and Data Access. From 27.3 it's System & App Protection Override: click +, add Snipo, then choose Override System Protections.",
    "Create an account or sign in, add a snippet, then type its shortcut in any app.",
  ],
};
type System = keyof typeof GUIDES;

export function SnipoInstall() {
  const [system, setSystem] = useState<System>("Windows");
  useEffect(() => { if (/Mac/.test(navigator.userAgent)) setSystem("Mac"); }, []);
  return (
    <section className="sec" id="install">
      <div className="snhead"><h2>How to install</h2>
        <div role="group" aria-label="Your computer">{(Object.keys(GUIDES) as System[]).map((s) => <button key={s} type="button" aria-pressed={s === system} onClick={() => setSystem(s)}>{s}</button>)}</div>
      </div>
      <Steps key={system} steps={GUIDES[system]} name="Snipo" slug={`snipo-${system.toLowerCase()}`} />
    </section>
  );
}
