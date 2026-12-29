import type { Metadata } from "next";
import { Shell } from "@/components/company/Shell";
import { EMAIL } from "@/lib/company";

export const metadata: Metadata = { title: "Privacy at App4Arc", description: "What App4Arc's website, ClipoMac, TaboMac and Snipo store, where it is kept, who else receives it and how to have it deleted.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Shell>
      <div className="wrap page">
        <h1>Privacy</h1>
        <p className="intro">This page explains what App4Arc&apos;s website and apps store, where it is kept, who else receives it and how to have it deleted.</p>
        <p className="updated">Last updated 30 December 2026</p>
        <div className="prose legal">
          <h2>In short</h2>
          <ul>
            <li>We don&apos;t sell your information, show ads or use analytics.</li>
            <li>ClipoMac and TaboMac keep what they handle on your Mac and send us nothing.</li>
            <li>Snipo stores your email address and your snippets online. The snippets are encrypted first, and we can&apos;t read them.</li>
            <li>You can delete your Snipo account yourself, at any time.</li>
          </ul>
          <h2>Who we are</h2>
          <p>App4Arc is a small software company in Dhaka, Bangladesh. We make ClipoMac, TaboMac and Snipo, and we run app4arc.com and snipo.app4arc.com. For anything about privacy, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <h2>This website</h2>
          <p>You don't need an account to use this site or download an app. To use Snipo you do, as explained below. We don't use advertising or analytics, and we don't set cookies for visitors.</p>
          <p>Your browser remembers two things for you: whether you chose the light or dark theme, and which install steps you ticked off. Both stay in your browser.</p>
          <p>The site is hosted by Vercel. Like any web host, it receives technical details such as your IP address when your browser asks for a page.</p>
          <h2>Downloads</h2>
          <p>App downloads come from GitHub, which receives your IP address when you download a file. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a> explains how it uses that.</p>
          <h2>ClipoMac</h2>
          <p>ClipoMac stores your clipboard history on your Mac, encrypted, with the key in your macOS Keychain. It has no code that sends your history to us or to anyone else.</p>
          <p>ClipoMac asks GitHub every six hours whether there is a new version, and tells you if there is. The request says nothing about you or your clips, though GitHub receives your IP address. You can turn this off in Settings, and nothing is installed by itself.</p>
          <h2>TaboMac</h2>
          <p>Nothing TaboMac sees leaves your Mac. It takes window previews only while the switcher or a Dock panel is open, keeps them in memory, and drops them 30 seconds after the last panel closes. It never stores the keys you press. The only thing it saves is your settings.</p>
          <p>Like ClipoMac, TaboMac asks GitHub every six hours whether there is a new version. The request says nothing about you or your windows, though GitHub receives your IP address. You can turn this off in Settings.</p>
          <p>Two features ask for extra permission, and only when you click Allow. With Automation, TaboMac reads and controls what is playing in Spotify or Apple Music while that app's panel is open. With Calendars, it reads your events only while they are shown. It doesn't store or change them.</p>
          <p>macOS marks downloaded apps and blocks them until you allow them. You do that once, for TaboMac's installer. The installer then checks the signature of the copy it installed and clears that mark from it, so macOS doesn't ask twice.</p>
          <h2>Snipo</h2>
          <p>Snipo needs an account, so your snippets can follow you from one computer to another. Your computer encrypts them before they are sent, with a key made from your password. We never receive the password. If you lose both your password and your recovery key, nobody can open your snippets, and that includes us.</p>
          <p>Our database is hosted by Supabase in Ireland. It holds your email address, your encrypted snippets and when each one last changed. From that we can tell roughly how many snippets you have and how big they are, but not what they say.</p>
          <p>If you use Snipo on the web and choose to stay signed in, your browser keeps your sign-in. If you don&apos;t, it is gone when you close the tab.</p>
          <p>Snipo has to notice what you type to spot a shortcut. The Windows, Mac and Linux apps keep at most the last 64 characters in memory, and never save or send them. Password fields are left alone. How often you use each snippet is counted on your computer only.</p>
          <p>The Windows, Mac and Linux apps ask GitHub every six hours whether there is a new version, and tell you if there is. Snipo from the Microsoft Store does not: the Store updates it. The request says nothing about you or your snippets, though GitHub receives your IP address. Nothing is installed by itself.</p>
          <p>You can delete your account, and everything stored with it, on <a href="https://snipo.app4arc.com/account">your account page</a>.</p>
          <h2 id="contact">When you write to us</h2>
          <p>We use your message, name and address to reply to you, and for nothing else. Our mailbox is hosted by Zoho Mail in India.</p>
          <p>The form on our contact page is delivered to that mailbox by a service called FormSubmit. It receives what you type in the form and your IP address, and it keeps a copy of the messages it delivers. If you would rather not use it, email us directly.</p>
          <h2>Who else receives something</h2>
          <p>We use five companies to run the website and the apps. Each receives only what its part needs:</p>
          <ul>
            <li><a href="https://vercel.com/legal/privacy-policy">Vercel</a> hosts our websites and receives your IP address when you open a page.</li>
            <li><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a> stores the app downloads and receives your IP address when you download one, or when one of our apps looks for an update.</li>
            <li><a href="https://supabase.com/privacy">Supabase</a> stores Snipo accounts and encrypted snippets, and receives your IP address when Snipo connects.</li>
            <li><a href="https://www.zoho.com/privacy.html">Zoho</a> stores the emails you send us.</li>
            <li><a href="https://formsubmit.co/">FormSubmit</a> delivers the contact form, and receives your message and IP address when you send it.</li>
          </ul>
          <h2>Seeing or deleting your information</h2>
          <p>ClipoMac and TaboMac keep their data on your Mac, so it is already in your hands. For Snipo, deleting your account removes your email address and snippets from our database. To see or delete the messages you sent us, or if you can&apos;t get into your Snipo account, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <h2>Changes to this page</h2>
          <p>When an app or this website starts to handle your information differently, we update this page and the date at the top.</p>
        </div>
      </div>
    </Shell>
  );
}
