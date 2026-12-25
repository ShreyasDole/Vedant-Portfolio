import Link from "next/link";
import { experience, strengths, faqs, education, project, skills, profile, statement, intro3, nav, work } from "../content/profile.js";
import Figure from "./Figure.jsx";
import Slides from "./Slides.jsx";
import { Pill, Statement } from "./Motion.jsx";

const isStock = (src) => !src.includes("/me-") && !src.includes("/sanctum-") && !src.includes("/spiti-") && !src.includes("/flow-") && !src.includes("/yoga-") && !src.includes("/rolling-") && !src.includes("/lolla-") && !src.includes("/ole-") && !src.includes("/mello-") && !src.includes("/swara-") && !src.includes("/imagica-");

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-stage">
        <div className="hero-name">
          <h1 aria-label={`${profile.name}, ${profile.role}`}>
            {[...profile.first].map((c, i) => <span key={i} style={{ "--i": i }} aria-hidden="true">{c}</span>)}
          </h1>
        </div>
        <Figure />
        <div className="hero-foot">
          <p className="eyebrow">Operations &amp; coordination</p>
          <p className="hero-actions">
            <Pill href="/work" className="white">View my work</Pill>
          </p>
        </div>
      </div>
      <aside className="hero-panel">
        <nav aria-label="Main">{nav.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
        <div>
          <p className="hello">Hi, I&apos;m <b>{profile.first}</b>. A commerce graduate with <b>hands-on</b> experience in operations, coordination and team leadership.</p>
          <ul className="ticks"><li>Operations</li><li>Team leadership</li><li>Vendor &amp; coordination</li></ul>
        </div>
        <div>
          <p className="label">Résumé</p>
          <div className="cv">
            <h3>{profile.name}</h3>
            <p>Operations · B.Com, Wilson College</p>
            <Pill href={profile.resume} download className="dark wide-pill">Download CV</Pill>
          </div>
          <p className="label"><a href={profile.resume} target="_blank" rel="noopener">View in browser</a></p>
          <p className="label avail"><b>{profile.availability}</b><span>{profile.availabilityNote}</span></p>
        </div>
      </aside>
    </section>
  );
}

export function Intro() {
  return (
    <section className="wrap intro">
      <Statement lines={statement} />
      <ul className="chips">{skills.map((k) => <li key={k}>{k}</li>)}</ul>
      <div className="three">
        {intro3.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
      </div>
    </section>
  );
}

const Photo = ({ src, alt = "" }) => (
  <figure>
    <img src={src} alt={alt} loading="lazy" />
    {isStock(src) && <figcaption>Placeholder photo</figcaption>}
  </figure>
);

export function Work() {
  return (
    <section className="wrap" id="work">
      <header className="head">
        <h2>Selected work<sup>({work.length})</sup></h2>
        <div><p>My internship and my project experience. Open one to see the projects.</p></div>
      </header>
      <div className="stack">
        {work.map((w, i) => (
          <article key={w.slug} className={["", "night"][i % 2]} style={{ "--i": i }}>
            <div className="card-text">
              <p className="card-top"><span>{w.kind}</span><span>{w.when}</span></p>
              <div>
                <h3><Link href={`/work/${w.slug}`}>{w.title}</Link></h3>
                <p className="mono">{w.role}</p>
                <p>{w.summary}</p>
                <ul className="chips small">{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="card-foot">
                <p><strong>{w.stat}</strong><span className="mono">{w.statNote}</span></p>
                <Pill href={`/work/${w.slug}`} className="dark">View projects</Pill>
              </div>
            </div>
            {w.logo ? <figure className="logo-tile"><img src={w.logo} alt={`${w.title} logo`} /></figure> : w.collage ? <figure className="collage">{w.collage.map((src) => <span key={src}><img src={src} alt="" loading="lazy" /></span>)}</figure> : <Photo src={w.image} />}
          </article>
        ))}
      </div>
    </section>
  );
}

export function Projects({ item }) {
  return (
    <section className="wrap">
      <Link className="underline" href="/work">← All work</Link>
      {item.logo && <div className="logo-tile logo-banner"><img src={item.logo} alt={`${item.title} logo`} /></div>}
      <header className="head project-head">
        <h2>{item.title}<sup>({item.projects.length})</sup></h2>
        <div><p>{item.kind} · {item.when}</p><p>{item.role}</p></div>
      </header>
      {item.points.length > 0 && <ul className="points lead-points">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>}
      <ol className="projects">
        {item.projects.map((p, i) => (
          <li key={p.name} className={p.feature ? "feature" : ""}>
            {p.gallery ? (
              <Slides label={p.name} items={[{ src: p.image, alt: p.alt }, ...p.gallery]} />
            ) : p.video ? (
              <figure className="video">
                <video src={p.video} poster={p.image} autoPlay muted loop playsInline aria-label={p.alt} />
              </figure>
            ) : p.image && <Photo src={p.image} alt={p.alt} />}
            <div>
              <p className="mono">{String(i + 1).padStart(2, "0")} · {p.meta}</p>
              <h3>{p.name}</h3>
              {p.lead && <p className="lead">{p.lead}</p>}
              {p.story?.map((t) => <p className="story" key={t}>{t}</p>)}
              {p.story && <p className="mono what">What I handled</p>}
              <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.tags && <ul className="chips small">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
      {item.more && (
        <div className="more-events">
          <h3>More events</h3>
          <ul className="chips">{item.more.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}
    </section>
  );
}

export function Strengths() {
  return (
    <section className="wrap" id="strengths">
      <header className="head">
        <h2>Some things I do well</h2>
        <div><p>A commerce background (B.Com, CGPA 8.01), backed by hands-on work.</p></div>
      </header>
      <ul className="strengths">
        {strengths.map((s) => (
          <li key={s.id}>
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
            <ul className="points">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return (
    <section className="wrap about" id="about">
      <img src="/images/me-crew.jpg" alt="Vedant wearing a lanyard and earpiece, holding a radio" loading="lazy" />
      <div>
        <Statement lines={[`I'm ${profile.first}.`, "I keep plans, people and suppliers moving."]} />
        <p>I am a commerce graduate from Wilson College who learned operations on the job: vendors confirmed, stock counted, teams briefed, and a calm answer when something breaks.</p>
      </div>
    </section>
  );
}

export function Resume() {
  const rows = [
    ...experience.slice(0, 3).map((e, i) => [i ? "Before" : "Latest", `${e.role}, ${e.org}`, e.points[0], e.when]),
    ["Education", "B.Com", education[0].where + " · " + education[0].score, education[0].when],
    ["Project", project.title, project.org, ""],
  ];
  return (
    <section className="wrap">
      <header className="head"><h2>My résumé</h2><div><p>The short version: experience, education and skills.</p></div></header>
      <div className="resume">
        <div className="resume-card">
          <p className="mono">{profile.name}</p>
          <h3>Operations and coordination, from first plan to final check.</h3>
          <p className="hero-actions">
            <Pill href={profile.resume} download className="orange">Download CV</Pill>
            <a href={profile.resume} target="_blank" rel="noopener" className="underline">View in browser</a>
          </p>
          <p className="mono">PDF · 1 page · {profile.location}</p>
        </div>
        <dl>
          {rows.map(([k, title, text, when]) => (
            <div key={title}><dt>{k}</dt><dd><b>{title}</b><span>{text}</span></dd><dd>{when}</dd></div>
          ))}
          <div><dt>Skills</dt><dd className="span"><ul className="chips small">{skills.map((s) => <li key={s}>{s}</li>)}</ul></dd></div>
        </dl>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="wrap faq">
      <div>
        <h2>Questions, answered</h2>
        <div className="mini">
          <img src="/images/face-wine.jpg" alt="" />
          <p>Still deciding? Send me the role and location and I will get back to you.<a href={`mailto:${profile.email}`} className="underline">Write to me</a></p>
        </div>
      </div>
      <div>
        {faqs.map((f, i) => <details key={f.q} name="faq" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="wrap cta">
      <div className="cta-text">
        <h2>Hiring for operations? Start with <b>one short message.</b></h2>
        <div>
          <Pill href="/contact" className="orange">Write to me</Pill>
          <p className="mono"><span className="dot">{profile.availability}</span><br />{profile.email}</p>
        </div>
      </div>
      <div className="cta-art"><img src="/images/figure.webp" alt="Illustration of Vedant on a burgundy backdrop" loading="lazy" /></div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="wrap" id="contact">
      <header className="head">
        <h2>Tell me about the role</h2>
        <div><p>Email, call or connect. Whichever is easiest for you.</p></div>
      </header>
      <div className="contact">
        <ul className="reach">
          {[
            ["Email", profile.email, `mailto:${profile.email}`],
            ["Mobile", profile.phone, profile.phoneHref],
            ["LinkedIn", "Vedant Patil", profile.linkedin],
            ["Instagram", "@vedantt_268", profile.instagram],
            ["Résumé", "Download PDF", profile.resume],
          ].map(([label, value, href]) => (
            <li key={label}>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(href === profile.resume ? { download: true } : {})}>
                <span className="mono">{label}</span><b>{value}</b>
              </a>
            </li>
          ))}
        </ul>
        <img src="/images/me-mirror.jpg" alt="Vedant taking a mirror photo in a navy shirt" loading="lazy" />
      </div>
    </section>
  );
}
