import Link from "next/link";
import { Big_Shoulders, Mona_Sans, Martian_Mono, Inter, Spline_Sans_Mono } from "next/font/google";
import { profile, services, nav } from "../content/profile.js";
import { Header, Arrow } from "../components/Motion.jsx";
import "./globals.css";

const display = Big_Shoulders({ weight: "900", subsets: ["latin"], variable: "--display" });
const hero = Mona_Sans({ subsets: ["latin"], variable: "--hero" });
const heroMono = Martian_Mono({ subsets: ["latin"], variable: "--hmono" });
const body = Inter({ subsets: ["latin"], variable: "--body" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--mono" });

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: "Vedant Patil · Event operations, Mumbai", template: "%s · Vedant Patil" },
  description: "Vedant Patil works in live event operations and production in Mumbai: setup, vendors, technical, merchandise and cashless desks.",
  openGraph: { images: ["/images/me-portrait.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={[display, hero, heroMono, body, mono].map((f) => f.variable).join(" ")}>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="foot">
          <div className="foot-top">
            <div className="hello-mail">
              <p className="mono">Say hello</p>
              <a href={`mailto:${profile.email}`}><span>{profile.email}</span><Arrow /></a>
              <p><span className="dot">{profile.availability}</span> <span className="dim">{profile.location}</span></p>
            </div>
            <ul><li className="mono">Site</li>{nav.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
            <ul><li className="mono">Services</li>{services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`}>{s.title}</Link></li>)}</ul>
            <ul><li className="mono">Follow</li><li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li><li><a href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li><li><a href={profile.phoneHref}>Phone</a></li><li><a href={profile.resume} download>Résumé</a></li></ul>
          </div>
          <p className="foot-name" aria-hidden="true">{profile.first}</p>
          <p className="foot-end">© {new Date().getFullYear()} {profile.name}</p>
        </footer>
      </body>
    </html>
  );
}
