"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, Folder, Mail, MessageCircle, MoveHorizontal, Plus, StickyNote } from "lucide-react";

// Everything written in these pictures is made up.
const HOME = "House 12, Lake Road, Dhaka 1212";
const APPS = [
  { name: "Mail", Icon: Mail, before: "Please send it to " },
  { name: "Chat", Icon: MessageCircle, before: "I live at " },
  { name: "Notes", Icon: StickyNote, before: "Deliver to " },
];
const TURN = 20, DONE = 8;

/** The same shortcut typed in one app after another. */
function AnyApp() {
  const ref = useRef<HTMLDivElement>(null);
  const [{ app, tick }, set] = useState({ app: 0, tick: DONE });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => set((s) => (s.tick < TURN ? { ...s, tick: s.tick + 1 } : { app: (s.app + 1) % APPS.length, tick: 0 })), 170);
    });
    seen.observe(ref.current!);
    return () => { clearInterval(timer); seen.disconnect(); };
  }, []);
  return (
    <div className="spapps" ref={ref}>
      {APPS.map(({ name, Icon, before }, i) => (
        <button key={name} type="button" className="spwin" data-at={(i - app + APPS.length) % APPS.length} aria-label={`Show Snipo in ${name.toLowerCase()}`} onClick={() => set({ app: i, tick: 0 })}>
          <span className="spbar"><Icon size={16} aria-hidden />{name}</span>
          <span className="sptext">{before}{i !== app || tick >= DONE ? <mark>{HOME}</mark> : <b>{"/home".slice(0, tick)}</b>}</span>
        </button>
      ))}
    </div>
  );
}

const SECRET = [["Home address", "q7Vx0+eRk2Zp"], ["12, Lake Road", "Yb9/3mLsD1wT"], ["Bank account", "Gt6PvN/0sJya"], ["0102 3344 5566", "m+R8dWk1BqZ7xh"]];

/** Drag across to compare your snippets with what is stored online. */
function Locked() {
  const [cut, setCut] = useState(54);
  return (
    <div className="splock" style={{ "--cut": `${cut}%` } as CSSProperties}>
      {[0, 1].map((side) => (
        <div key={side} className={side ? "theirs" : "yours"} aria-hidden="true"><small>{side ? "What we see" : "What you see"}</small>{SECRET.map((s) => <span key={s[0]}>{s[side]}</span>)}</div>
      ))}
      <i aria-hidden="true"><MoveHorizontal size={20} /></i>
      <input type="range" min={0} max={100} value={cut} onChange={(e) => setCut(+e.target.value)} aria-label="Compare what you see with what we see" />
    </div>
  );
}

const FOLDERS = [
  { name: "Work", rows: [["Opening hours", "/hours"], ["Thank-you note", "/thanks"]] },
  { name: "Home", rows: [["Home address", "/home"], ["Wi-Fi for guests", "/wifi"]] },
];

function Folders() {
  const [open, setOpen] = useState(0);
  return (
    <div className="spfolders">
      {FOLDERS.map((f, i) => (
        <div key={f.name}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><ChevronDown size={18} aria-hidden /><Folder size={19} aria-hidden />{f.name}</button>
          {open === i && <ul>{f.rows.map(([n, s]) => <li key={s}>{n}<b>{s}</b></li>)}</ul>}
        </div>
      ))}
    </div>
  );
}

const SYNC = ["/home", "/hours"], MORE = ["/thanks", "/wifi"];

/** Add a shortcut on one computer and it turns up on the other. */
function Computers() {
  const [added, setAdded] = useState(0);
  const all = [...SYNC, ...MORE.slice(0, added)];
  return (
    <div className="spsync">
      {["PC", "Mac"].map((name, i) => (
        <div key={name} className={i ? "sppc laptop" : "sppc"}>
          <div>{all.map((s, n) => <b key={s} data-new={n >= SYNC.length} style={{ animationDelay: i ? ".55s" : "0s" }}>{s}</b>)}
            {!i && <button type="button" aria-label={added < MORE.length ? "Add a shortcut" : "Start over"} onClick={() => setAdded((added + 1) % (MORE.length + 1))}><Plus size={18} style={{ rotate: added < MORE.length ? "0deg" : "45deg" }} aria-hidden /></button>}</div>
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

export function SnipoPictures() {
  return (
    <ul className="sppics">
      <li><AnyApp /><h2>Works in your other apps</h2></li>
      <li><Locked /><h2>Only you can read your snippets</h2></li>
      <li><Folders /><h2>Sorted in folders</h2></li>
      <li><Computers /><h2>The same on every computer</h2></li>
    </ul>
  );
}
