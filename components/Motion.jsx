"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { nav } from "../content/profile.js";

export const Arrow = () => (
  <i className="arrow" aria-hidden="true">
    <svg viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
  </i>
);

export const Pill = ({ href, children, className = "", ...rest }) => {
  const Tag = href?.startsWith("/") && !rest.download ? Link : "a";
  return <Tag href={href} className={`pill ${className}`} {...rest}><span>{children}</span><Arrow /></Tag>;
};

// On the home page the hero carries its own nav, so this bar appears after it scrolls away.
export function Header() {
  const home = usePathname() === "/";
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(scrollY > innerHeight * 0.8);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`bar ${home ? "over" : ""} ${!home || past ? "on" : ""}`}>
      <Link href="/" className="bar-logo">Vedant</Link>
      <nav aria-label="Main">{nav.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
      <Pill href="/contact" className="orange">Get in touch</Pill>
    </header>
  );
}

export function Loader() {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) return setGone(true);
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + 4);
      setN(v);
      if (v === 100) { clearInterval(t); sessionStorage.setItem("seen", "1"); setTimeout(() => setGone(true), 900); }
    }, 40);
    return () => clearInterval(t);
  }, []);
  if (gone) return null;
  return (
    <div className={`loader ${n === 100 ? "out" : ""}`} aria-hidden="true">
      <div className="loader-top"><span><b /> {n < 100 ? "LOADING" : "READY"}</span><span>{n}</span></div>
      <div className="loader-line" style={{ scale: `${n / 100} 1` }} />
      <div className="loader-name">Vedant</div>
    </div>
  );
}

// Words darken one by one as the heading scrolls up the screen.
export function Statement({ lines }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [...el.querySelectorAll("span")];
    const on = () => {
      const r = el.getBoundingClientRect();
      const p = (innerHeight * 0.92 - r.top) / (innerHeight * 0.55);
      words.forEach((w, i) => (w.style.opacity = i < p * words.length ? 1 : 0.16));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <h2 className="statement" ref={ref}>
      {lines.map((line, l) => (
        <em key={l}>{line.split(" ").map((w, i) => <span key={i}>{w} </span>)}</em>
      ))}
    </h2>
  );
}

// Service rows with a preview picture that follows the row being pointed at.
export function ServiceList({ services }) {
  const [on, setOn] = useState(0);
  return (
    <div className="svc">
      <ul>
        {services.map((s, i) => (
          <li key={s.id} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <Link href={`/services#${s.id}`}><small>0{i + 1}</small><h3>{s.title}</h3><p>{s.summary}</p></Link>
          </li>
        ))}
      </ul>
      <figure className="svc-view" aria-hidden="true">
        {services.map((s, i) => <img key={s.id} src={s.image} alt="" className={i === on ? "on" : ""} />)}
        <figcaption>0{on + 1} / 0{services.length}</figcaption>
      </figure>
    </div>
  );
}
