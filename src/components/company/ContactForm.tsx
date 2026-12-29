"use client";
import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { EMAIL } from "@/lib/company";

const FIELDS = ["name", "email", "subject", "message"] as const;
type Field = (typeof FIELDS)[number];
type Values = Record<Field, string>;
const EMPTY: Values = { name: "", email: "", subject: "", message: "" };
const TOPICS = ["Help with an app", "Bug report", "Suggestion", "Hello"];
const MAX = { name: 100, email: 254, subject: 150, message: 5000 };

function check(v: Values) {
  const wrong: Partial<Values> = {};
  if (!v.name) wrong.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) wrong.email = "Enter your full email address, so we can reply.";
  if (!v.subject) wrong.subject = "Add a subject, or pick one above.";
  if (!v.message) wrong.message = "Write your message.";
  return wrong;
}

/** FormSubmit passes the message on to our mailbox. It answers 200 even when it
    didn't, so only success "true" counts as sent. */
async function send(v: Values, trap: string) {
  const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...v, _subject: `[App4Arc] ${v.subject}`, _template: "table", _captcha: "false", _honey: trap }),
    signal: AbortSignal.timeout(20_000),
  });
  const answer = await res.json();
  if (!res.ok || String(answer.success) !== "true") throw new Error("not sent");
}

export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [wrong, setWrong] = useState<Partial<Values>>({});
  const [state, setState] = useState<"" | "sending" | "sent" | "failed">("");
  const form = useRef<HTMLFormElement>(null);

  const change = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setWrong((w) => ({ ...w, [field]: undefined }));
    setState((s) => (s === "sending" ? s : ""));
  };
  const focus = (field: Field) => (form.current?.elements.namedItem(field) as HTMLElement | null)?.focus();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const clean = Object.fromEntries(FIELDS.map((f) => [f, values[f].trim()])) as Values;
    const found = check(clean);
    setWrong(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) return focus(first);
    setState("sending");
    try {
      await send(clean, (form.current?.elements.namedItem("_honey") as HTMLInputElement).value);
      setValues(EMPTY); setState("sent");
    } catch { setState("failed"); }
  }

  const props = (field: Field) => ({
    id: `contact-${field}`, name: field, required: true, maxLength: MAX[field], value: values[field],
    onChange: (e: { target: { value: string } }) => change(field, e.target.value),
    "aria-invalid": !!wrong[field], "aria-describedby": wrong[field] ? `contact-${field}-wrong` : undefined,
  });
  const error = (field: Field) => wrong[field] && <p className="wrong" id={`contact-${field}-wrong`}>{wrong[field]}</p>;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`;

  return (
    <form ref={form} className="panel cform" action={`https://formsubmit.co/${EMAIL}`} method="POST" onSubmit={submit} noValidate>
      <input type="hidden" name="_template" value="table" />
      <input className="trap" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="two">
        <div className="fld"><label htmlFor="contact-name">Your name</label><input type="text" autoComplete="name" {...props("name")} />{error("name")}</div>
        <div className="fld"><label htmlFor="contact-email">Email address</label><input type="email" autoComplete="email" {...props("email")} />{error("email")}</div>
      </div>
      <div className="fld">
        <label htmlFor="contact-subject">Subject</label>
        <div className="topics" role="group" aria-label="Pick a subject">{TOPICS.map((t) => (
          <button key={t} type="button" aria-pressed={values.subject === t} onClick={() => change("subject", t)}>{t}</button>
        ))}</div>
        <input type="text" {...props("subject")} />{error("subject")}
      </div>
      <div className="fld">
        <label htmlFor="contact-message">Message</label>
        <textarea rows={6} {...props("message")} placeholder={values.subject === "Bug report" ? "Which app and version, your Windows, macOS or Linux version, and what happened" : "Which app is it about, and how can we help?"} />{error("message")}
      </div>
      <div className="sendrow">
        <button className="btn big" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}<Send size={18} aria-hidden /></button>
        <small>FormSubmit delivers this form to us. <a href="/privacy#contact">Privacy</a></small>
      </div>
      <div role="status">{state === "sent" && <p className="note good">Your message is sent. We&apos;ll reply by email.</p>}</div>
      <div role="alert">{state === "failed" && <p className="note bad">Your message wasn&apos;t sent. Try again, or <a href={mail}>send it from your email app</a>.</p>}</div>
    </form>
  );
}
