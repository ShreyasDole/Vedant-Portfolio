"use client";
import { useState } from "react";

export default function Inbox() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const auth = { Authorization: `Bearer ${password}` };

  async function load(e) {
    e?.preventDefault();
    setError("");
    const res = await fetch("/api/enquiries", { headers: auth });
    const out = await res.json().catch(() => ({ error: "Could not load enquiries." }));
    res.ok ? setRows(out.enquiries) : setError(out.error);
  }

  async function remove(id) {
    if (!confirm("Delete this enquiry for good?")) return;
    const res = await fetch(`/api/enquiries?id=${id}`, { method: "DELETE", headers: auth });
    res.ok ? load() : setError("Could not delete it.");
  }

  return (
    <section className="wrap">
      <header className="head"><h2>Enquiries</h2></header>
      {!rows && (
        <form className="form login" onSubmit={load}>
          <label htmlFor="pw" className="wide"><span>Password</span><input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
          <button className="btn wide">Open inbox</button>
        </form>
      )}
      {error && <p className="err" role="alert">{error}</p>}
      {rows && !rows.length && <p>No enquiries yet. Messages from the contact form show up here.</p>}
      {rows?.map((r) => (
        <article className="enquiry" key={r.id}>
          <p className="mono">{new Date(r.receivedAt).toLocaleString("en-IN")}</p>
          <h3>{r.name}</h3>
          <p><a href={`mailto:${r.email}`}>{r.email}</a> {r.phone}</p>
          <p className="mono">{[r.service, r.date, r.city].filter(Boolean).join(" · ")}</p>
          <p className="msg">{r.message}</p>
          <button className="btn ghost" onClick={() => remove(r.id)}>Delete</button>
        </article>
      ))}
    </section>
  );
}
