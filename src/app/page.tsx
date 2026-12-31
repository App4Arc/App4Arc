import { AppList } from "@/components/AppList";
import { Data } from "@/components/Data";
import { Arches } from "@/components/company/Arches";
import { Shell } from "@/components/company/Shell";
import { Values } from "@/components/company/Values";
import { COMPANY, SUMMARY } from "@/lib/company";
import { companyData, tags } from "@/lib/seo";

export const metadata = tags({ title: `${COMPANY}: free apps for Mac, Windows and Linux`, description: SUMMARY, url: "/" });

export default function Home() {
  return (
    <Shell>
      <Data of={companyData} />
      <Arches className="cohero">
        <div className="wrap over">
          <h1>Useful apps that stay out of your way</h1>
          <p>App4Arc is a small software company in Dhaka. We make free apps for Mac, Windows and Linux that do one job, then leave you to yours.</p>
          <div className="dls"><a className="btn big" href="#apps">See our apps</a><a className="btn big plain" href="/about">About App4Arc</a></div>
        </div>
      </Arches>
      <section className="wrap cosec" id="apps"><h2>Our apps</h2><p className="intro">Each one fixes a single everyday annoyance: losing something you copied, hunting for a window, or typing the same text again.</p><AppList level="h3" /></section>
      <section className="wrap cosec"><h2>Four things we hold every app to</h2><p className="intro">This is what you can expect from every app we make.</p><Values /></section>
      <section className="wrap cosec ask">
        <h2>Need help, or found a bug?</h2>
        <div><p>Write to us and tell us which app you use. We read every message and reply by email.</p><a className="btn big" href="/contact">Contact us</a></div>
      </section>
    </Shell>
  );
}
