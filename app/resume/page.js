import { profile, experience, education, project, skills } from "../../content/profile.js";
export const metadata = { title: "Résumé" };

export default function Resume() {
  return (
    <article className="sheet">
      <header>
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
          <p className="mono">{profile.location} · {profile.email} · {profile.phone}</p>
          <p className="mono"><a href={profile.linkedin}>linkedin.com/in/vedant-patil-b8b638405</a></p>
        </div>
        <img src={profile.photo} alt="" />
      </header>
      <h2>Summary</h2>
      <p>Commerce graduate with hands-on experience in live event operations, production coordination and on-ground execution in high-pressure settings. Has led teams, coordinated logistics and vendors, and solved problems in real time.</p>
      <h2>Experience</h2>
      {experience.map((e) => (
        <section key={e.org + e.when}>
          <h3>{e.role} · {e.org} <span>{e.when}</span></h3>
          <p className="mono">{e.event}</p>
          <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}
      <h2>Project</h2>
      <section>
        <h3>{project.title} <span>{project.org}</span></h3>
        <ul>{project.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
      <h2>Education</h2>
      <ul>{education.map((e) => <li key={e.where}>{e.what}, {e.where} ({e.when}) · {e.score}</li>)}</ul>
      <h2>Skills</h2>
      <p>{skills.join(", ")}</p>
    </article>
  );
}
