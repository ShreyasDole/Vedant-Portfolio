"use client";
import { useState } from "react";
import { services, profile } from "../content/profile.js";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending"); setError(""); setFields({});
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json();
      if (res.ok) return setStatus("sent");
      setError(out.error); setFields(out.fields || {});
    } catch {
      setError(`No connection. Try again, or email ${profile.email}.`);
    }
    setStatus("idle");
  }

  if (status === "sent")
    return (
      <div className="sent" role="status">
        <h3>Message sent</h3>
        <p>Thank you. I will reply to the email you gave.</p>
        <button type="button" className="btn" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );

  const field = (id, label, props = {}) => (
    <label htmlFor={id}>
      <span>{label}</span>
      {props.rows ? <textarea id={id} name={id} {...props} /> : <input id={id} name={id} {...props} />}
      {fields[id] && <em>{fields[id]}</em>}
    </label>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field("name", "Your name", { autoComplete: "name", maxLength: 100 })}
      {field("email", "Email", { type: "email", autoComplete: "email", maxLength: 200 })}
      {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel", maxLength: 30 })}
      <label htmlFor="service">
        <span>What you need</span>
        <select id="service" name="service" defaultValue="">
          <option value="">Choose one</option>
          {services.map((s) => <option key={s.id}>{s.title}</option>)}
          <option>Something else</option>
        </select>
      </label>
      {field("date", "Event date (optional)", { type: "date" })}
      {field("city", "City or venue (optional)", { maxLength: 100 })}
      <div className="wide">{field("message", "About the event", { rows: 5, maxLength: 3000 })}</div>
      <input className="hp" id="website" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && <p className="wide err" role="alert">{error}</p>}
      <button className="btn wide" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
