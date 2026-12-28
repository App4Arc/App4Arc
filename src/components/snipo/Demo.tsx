"use client";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

// Made-up snippets, for trying Snipo on the page.
const SNIPPETS: [shortcut: string, name: string, text: () => string][] = [
  ["/home", "Home address", () => "House 12, Lake Road, Dhaka 1212"],
  ["/hours", "Opening hours", () => "We are open Sunday to Thursday, 9 am to 6 pm."],
  ["/date", "Today's date", () => new Date().toLocaleDateString("en-GB", { dateStyle: "long" })],
  ["/thanks", "Thank-you note", () => "Thank you for your order! It ships tomorrow, and I'll send you the tracking number."],
];
const START = "Hello Rafi,\nplease send it to /h";

/** The start of a shortcut right before the caret. As in Snipo, it counts only after a space, bracket, quote or line start. */
const typed = (before: string) => /(?:^|[\s([{"'])(\/[a-z]*)$/i.exec(before)?.[1].toLowerCase() ?? "";

/** A text box where Snipo's shortcuts and suggestion list work. */
export function SnipoDemo() {
  const box = useRef<HTMLTextAreaElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const caretAfter = useRef<number>(undefined);
  const [text, setText] = useState(START);
  const [caret, setCaret] = useState(START.length);
  const [at, setAt] = useState(0);
  const [closed, setClosed] = useState(false);
  const [place, setPlace] = useState<{ x: number; y: number }>();
  const [said, setSaid] = useState("");

  const part = typed(text.slice(0, caret));
  const found = part && !closed ? SNIPPETS.filter(([s]) => s.startsWith(part)) : [];
  // A lone "/" may be just a slash, so nothing is chosen yet and Enter keeps its normal meaning.
  const on = part.length > 1 || at > 0 ? Math.min(at, found.length - 1) : -1;

  useLayoutEffect(() => {
    if (caretAfter.current === undefined) return;
    box.current!.setSelectionRange(caretAfter.current, caretAfter.current);
    caretAfter.current = undefined;
  }, [text]);

  // Text boxes don't say where the caret is, so a hidden copy of the text is measured.
  const open = found.length > 0;
  useLayoutEffect(() => {
    if (!open) return;
    const put = () => {
      const mark = copy.current!.querySelector("i")!, room = copy.current!.clientWidth - 232;
      setPlace({ x: Math.max(8, Math.min(mark.offsetLeft - 16, room)), y: mark.offsetTop + mark.offsetHeight + 6 - box.current!.scrollTop });
    };
    put();
    document.fonts?.ready.then(put);
    addEventListener("resize", put);
    return () => removeEventListener("resize", put);
  }, [text, caret, open]);

  const insert = (value: string, end: number, length: number, i: number) => {
    const [shortcut, name, make] = SNIPPETS[i], full = make();
    const next = value.slice(0, end - length) + full + value.slice(end);
    caretAfter.current = end - length + full.length;
    setText(next); setCaret(caretAfter.current); setAt(0);
    setSaid(`${shortcut} became ${name.toLowerCase()}.`);
  };
  const change = (value: string, end: number) => {
    setClosed(false); setAt(0);
    const now = typed(value.slice(0, end)), i = SNIPPETS.findIndex(([s]) => s === now);
    if (i >= 0 && value.length > text.length) return insert(value, end, now.length, i);
    setText(value); setCaret(end);
  };
  const pick = (shortcut: string) => {
    insert(text, caret, part.length, SNIPPETS.findIndex(([s]) => s === shortcut));
    box.current!.focus();
  };
  /** The buttons under the box put a shortcut in for people who would rather not type. */
  const press = (i: number) => {
    const before = text.slice(0, caret - part.length), gap = before && !/\s$/.test(before) ? " " : "";
    insert(before + gap + text.slice(caret), before.length + gap.length, 0, i);
  };
  const key = (e: KeyboardEvent) => {
    if (!found.length || e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") setAt((on + (e.key === "ArrowDown" ? 1 : on < 0 ? 0 : -1) + found.length) % found.length);
    else if ((e.key === "Enter" || e.key === "Tab") && on >= 0) pick(found[on][0]);
    else if (e.key === "Escape") setClosed(true);
    else return;
    e.preventDefault();
  };

  return (
    <div className="sn">
      <div className="snwin">
      <label htmlFor="sn-box"><i /><i /><i />New message</label>
      <div className="snfield">
        <textarea id="sn-box" ref={box} value={text} spellCheck={false} autoComplete="off" autoCapitalize="none"
          aria-describedby="sn-help" onKeyDown={key}
          onChange={(e) => change(e.target.value, e.target.selectionStart)}
          onSelect={(e) => { if (caretAfter.current === undefined) setCaret(e.currentTarget.selectionStart); }} />
        <div className="sncopy" ref={copy} aria-hidden="true">{text.slice(0, caret)}<i>{"\u200b"}</i></div>
        {open && place && (
          <div className="snlist" style={{ left: place.x, top: place.y }}>
            {found.map(([s, name], i) => (
              <button key={s} type="button" tabIndex={-1} data-on={i === on} onPointerEnter={() => setAt(i)}
                onMouseDown={(e) => e.preventDefault()} onClick={() => pick(s)}><b>{s}</b>{name}</button>
            ))}
            <small>↑ ↓ to choose, Enter to insert</small>
          </div>
        )}
      </div>
      </div>
      <div className="sntry">
        <span id="sn-help">Try typing</span>
        {SNIPPETS.map(([s, name], i) => <button key={s} type="button" aria-label={`Insert ${name.toLowerCase()}, ${s}`} onClick={() => press(i)}>{s}</button>)}
      </div>
      <p className="snsaid" role="status">{said}</p>
    </div>
  );
}
