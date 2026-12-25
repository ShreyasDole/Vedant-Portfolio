import Link from "next/link";
import { experience, services, steps, faqs, education, project, skills, profile, statement, intro3, events, nav, work } from "../content/profile.js";
import ContactForm from "./ContactForm.jsx";
import Figure from "./Figure.jsx";
import { Pill, Statement, ServiceList } from "./Motion.jsx";

const isStock = (src) => !src.includes("/me-") && !src.includes("/sanctum-");

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-stage">
        <Link href="/" className="hero-logo"><img src="/images/face.jpg" alt="" />{profile.first}</Link>
        <div className="hero-name">
          <span className="tag open" aria-hidden="true">&lt;h1&gt;</span>
          <h1 aria-label={`${profile.name}, ${profile.role}`}>
            {[...profile.first].map((c, i) => <span key={i} style={{ "--i": i }} aria-hidden="true">{c}</span>)}
          </h1>
          <span className="tag close" aria-hidden="true">&lt;/h1&gt;</span>
        </div>
        <Figure />
        <div className="hero-foot">
          <p className="eyebrow">Event operations &amp; production</p>
          <p className="hero-actions">
            <Pill href="/work" className="white">View my work</Pill>
            <Link href="/contact" className="underline">Get in touch</Link>
          </p>
          <div className="faces">
            <ul aria-hidden="true">
              {["face", "face-2", "face-3", "face-4"].map((f) => <li key={f}><img src={`/images/${f}.jpg`} alt="" /></li>)}
              <li>+3</li>
            </ul>
            <p>On the floor at {events.length} events<br />and counting</p>
          </div>
        </div>
      </div>
      <aside className="hero-panel">
        <nav aria-label="Main">{nav.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
        <div>
          <p className="hello">Hi, I&apos;m <b>{profile.first}</b>. I run <b>live, on-ground</b> event operations for festivals, brands and colleges.</p>
          <ul className="ticks"><li>Vendors and logistics</li><li>Sound and lighting</li><li>Calm on show day</li></ul>
        </div>
        <div>
          <p className="label">Résumé</p>
          <div className="cv">
            <h3>{profile.name}</h3>
            <p>Event operations · B.Com, Wilson College</p>
            <Pill href={profile.resume} download className="dark wide-pill">Download CV</Pill>
          </div>
          <p className="label"><Link href="/resume">View in browser</Link></p>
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
      <ul className="chips">{events.map((e) => <li key={e}>{e}</li>)}</ul>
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
            {w.logo ? <figure className="logo-tile"><img src={w.logo} alt={`${w.title} logo`} /></figure> : <Photo src={w.image} />}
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
            {p.video ? (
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
    </section>
  );
}

export function Services({ detailed }) {
  return (
    <section className="wrap" id="services">
      <header className="head">
        <h2>Five things I do well</h2>
        <div><p>One person from the first call to pack down.</p>{!detailed && <Link className="underline" href="/services">All services</Link>}</div>
      </header>
      {!detailed ? <ServiceList services={services} /> : (
        <div className="stack">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} style={{ "--i": i }}>
              <div className="card-text">
                <p className="card-top"><span>0{i + 1} / 0{services.length}</span></p>
                <div><h3>{s.title}</h3><p>{s.summary}</p><ul className="points">{s.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
                <div className="card-foot"><Pill href="/contact" className="dark">Ask about this</Pill></div>
              </div>
              <figure><img src={s.image} alt="" loading="lazy" />{isStock(s.image) && <figcaption>Placeholder photo</figcaption>}</figure>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function Process() {
  return (
    <section className="wrap">
      <header className="head"><h2>First call to pack down</h2><div><p>How a typical event runs with me on it.</p></div></header>
      <ol className="bento">
        {steps.map((s, i) => (
          <li key={s.n} className={s.image ? "pic" : i === 1 ? "night" : "plain"}>
            {s.image && <img src={s.image} alt="" loading="lazy" />}
            <p className="card-top"><span>{s.n}</span><span>{s.when}</span></p>
            <div><h3>{s.title}</h3><p>{s.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function About() {
  return (
    <section className="wrap about" id="about">
      <img src="/images/me-crew.jpg" alt="Vedant in a crew lanyard and earpiece, holding a radio beside a boxing ring" loading="lazy" />
      <div>
        <Statement lines={[`I'm ${profile.first}.`, "I care about the part of a show the audience never sees."]} />
        <p>I am a commerce graduate from Wilson College who learned event work on the floor. Vendors confirmed, stock counted, crew briefed, and a calm answer when something breaks.</p>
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
          <h3>Live event operations and production, from setup to pack down.</h3>
          <p className="hero-actions">
            <Pill href={profile.resume} download className="orange">Download CV</Pill>
            <Link href="/resume" className="underline">View in browser</Link>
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
          <img src="/images/face.jpg" alt="" />
          <p>Still deciding? Send me the date and venue and I will tell you what I can cover.<Link href="/contact" className="underline">Write to me</Link></p>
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
        <h2>Your next event starts with <b>one short message.</b></h2>
        <div>
          <Pill href="/contact" className="orange">Write to me</Pill>
          <p className="mono"><span className="dot">{profile.availability}</span><br />{profile.email}</p>
        </div>
      </div>
      <div className="cta-art"><img src="/images/figure.webp" alt="Illustration of Vedant on an orange backdrop" loading="lazy" /></div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="wrap" id="contact">
      <header className="head">
        <h2>Tell me about the event</h2>
        <div><p><a href={`mailto:${profile.email}`}>{profile.email}</a><br /><a href={profile.phoneHref}>{profile.phone}</a><br /><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></p></div>
      </header>
      <div className="contact">
        <ContactForm />
        <img src="/images/me-mirror.jpg" alt="Vedant taking a mirror photo in a navy shirt" loading="lazy" />
      </div>
    </section>
  );
}
