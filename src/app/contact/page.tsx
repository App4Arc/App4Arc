import { Code2, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/company/ContactForm";
import { CopyEmail } from "@/components/company/CopyEmail";
import { Shell } from "@/components/company/Shell";
import { GITHUB } from "@/lib/company";
import { tags } from "@/lib/seo";

export const metadata = tags({
  title: "Contact App4Arc: app help and bug reports",
  description: "Send App4Arc a message to get help with ClipoMac, TaboMac or Snipo, report a bug or suggest an idea, or email mail@app4arc.com.",
  url: "/contact",
});

export default function Contact() {
  return (
    <Shell at="/contact">
      <div className="wrap page">
        <h1>Get in touch</h1>
        <p className="intro">Get help with an app, report a bug or suggest an idea. We read every message and reply by email.</p>
        <div className="contact">
          <section className="panel" aria-labelledby="details">
            <h2 id="details">Contact details</h2>
            <ul>
              <li><Mail size={20} aria-hidden /><div><small>Email</small><CopyEmail /></div></li>
              <li><MapPin size={20} aria-hidden /><div><small>Location</small><strong>Dhaka, Bangladesh</strong></div></li>
              <li><Code2 size={20} aria-hidden /><div><small>GitHub</small><a href={GITHUB}>github.com/App4Arc</a></div></li>
            </ul>
          </section>
          <ContactForm />
        </div>
      </div>
    </Shell>
  );
}
