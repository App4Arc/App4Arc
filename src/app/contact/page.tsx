import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { CopyEmail } from "@/components/company/CopyEmail";
import { Shell } from "@/components/company/Shell";
import { mailto } from "@/lib/company";

export const metadata: Metadata = { title: "Contact App4Arc", description: "Email App4Arc at mail@app4arc.com to get help with ClipoMac, TaboMac or Snipo, report a bug or suggest an idea.", alternates: { canonical: "/contact" } };

const REASONS = [
  ["Get help with an app", "Tell us which app it is, what you were trying to do and where you got stuck.", "Help with an app"],
  ["Report a bug", "Include the app's version, your Windows, macOS or Linux version and what happened. A screenshot helps.", "Bug report"],
  ["Suggest something", "An idea for one of our apps, or a problem you wish an app would solve.", "Suggestion"],
  ["Ask anything else", "Privacy, press, partnerships or a plain hello.", "Hello"],
];

export default function Contact() {
  return (
    <Shell at="/contact">
      <div className="wrap page contact">
        <div><h1>Contact us</h1><p className="intro">Write to us about any of our apps. Pick a reason and your email app opens with the subject filled in, or use the address below.</p><CopyEmail /></div>
        <ul>{REASONS.map(([name, text, subject]) => (
          <li key={name}><a href={mailto(subject)}><span><strong>{name}</strong><small>{text}</small></span><ChevronRight size={22} aria-hidden /></a></li>
        ))}</ul>
      </div>
    </Shell>
  );
}
