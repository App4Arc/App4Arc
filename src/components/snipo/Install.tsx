"use client";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, FolderClosed, MousePointer2 } from "lucide-react";

const icon = <img src="/seed/snipo.png" alt="" />;
const signIn = <div className="spform">{icon}<i /><i /><b>Sign in</b></div>;
const typing = <div className="sptype"><b>/home</b><ArrowRight size={20} /><span>House 12, Lake Road</span></div>;

const GUIDES: Record<"Windows" | "Mac", [ReactNode, string][]> = {
  Windows: [
    [<div className="spfile" key="1">{icon}<span>Snipo-Setup.exe</span><MousePointer2 size={26} /></div>, "Open the file"],
    [<div className="spask" key="2"><strong>Windows protected your PC</strong><u>More info</u><b>Run anyway</b></div>, "Choose More info, then Run anyway"],
    [signIn, "Sign in or create an account"],
    [typing, "Add a snippet and type its shortcut"],
  ],
  Mac: [
    [<div className="spdrag" key="1">{icon}<ArrowRight size={26} /><FolderClosed size={64} strokeWidth={1.4} /></div>, "Drag Snipo to Applications and open it"],
    [<div className="spask" key="2"><strong>Privacy & Security</strong><span>Snipo was blocked</span><b>Open Anyway</b></div>, "Click Open Anyway in System Settings"],
    [<div className="spallow" key="3">{icon}<span>Snipo</span><i /></div>, "Let Snipo type. It shows you where"],
    [signIn, "Sign in, then type a shortcut"],
  ],
};
type System = keyof typeof GUIDES;
const WHY: Record<System, string> = {
  Windows: "Windows warns you because Snipo isn't signed with a paid certificate yet.",
  Mac: "macOS blocks Snipo the first time because Apple hasn't checked it.",
};

export function SnipoInstall() {
  const [system, setSystem] = useState<System>("Windows");
  useEffect(() => { if (/Mac/.test(navigator.userAgent)) setSystem("Mac"); }, []);
  return (
    <section className="sec" id="install">
      <div className="snhead"><h2>How to install</h2>
        <div role="group" aria-label="Your computer">{(Object.keys(GUIDES) as System[]).map((s) => <button key={s} type="button" aria-pressed={s === system} onClick={() => setSystem(s)}>{s}</button>)}</div>
      </div>
      <ol className="spsteps">{GUIDES[system].map(([picture, text], i) => <li key={text}><div aria-hidden="true">{picture}</div><p><b aria-hidden="true">{i + 1}</b>{text}</p></li>)}</ol>
      <p className="stepnote">{WHY[system]}</p>
    </section>
  );
}
