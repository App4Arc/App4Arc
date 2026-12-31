import { Arches } from "@/components/company/Arches";
import { Shell } from "@/components/company/Shell";
import { EMAIL } from "@/lib/company";
import { siteUrl } from "@/lib/hosts";
import { tags } from "@/lib/seo";

export const metadata = tags({
  title: "About App4Arc, a software company in Dhaka, Bangladesh",
  description: "App4Arc is a small software company in Dhaka, Bangladesh. Read what we make, how we choose what to build and what we promise about your data.",
  url: "/about",
});

export default function About() {
  return (
    <Shell at="/about">
      <div className="wrap page">
        <h1 className="long">We make small tools for the things you do on a computer all day</h1>
        <p className="intro">App4Arc is a small software company in Dhaka, Bangladesh. We build apps for Mac, Windows and Linux.</p>
        <Arches className="band" />
        <div className="story">
          <div className="prose sections">
            <h2>What we make</h2>
            <p><a href={siteUrl("clipomac")}>ClipoMac</a> remembers what you copy on your Mac, so you can find an earlier clip and use it again.</p>
            <p><a href={siteUrl("tabomac")}>TaboMac</a> lets you switch between open windows the way Alt+Tab does on Windows. It also shows an app&apos;s windows when you point at it in the Dock.</p>
            <p><a href={siteUrl("snipo")}>Snipo</a> is for anything you type again and again. You type a short code and it puts in the whole text, on Windows, Mac, Linux and the web.</p>
            <h2>How we choose what to build</h2>
            <p>We look for small, everyday annoyances and build one app for each. We would rather make a few apps well than many in a hurry, so an app does its one job and doesn&apos;t grow into something else.</p>
            <h2>How we treat your data</h2>
            <p>What you copy and the windows you open stay on your computer. Snipo is the only app that keeps something online, and it encrypts your snippets before they leave your computer. Our <a href="/privacy">privacy page</a> explains it app by app.</p>
            <h2>What it costs</h2>
            <p>All three apps are free to download, and you don&apos;t need an account to do it. Only Snipo asks you to make one, so your snippets can follow you to another computer.</p>
          </div>
          <dl>
            <div><dt>Based in</dt><dd>Dhaka, Bangladesh</dd></div>
            <div><dt>Apps</dt><dd>ClipoMac, TaboMac and Snipo</dd></div>
            <div><dt>First app</dt><dd>ClipoMac, December 2026</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          </dl>
        </div>
      </div>
    </Shell>
  );
}
