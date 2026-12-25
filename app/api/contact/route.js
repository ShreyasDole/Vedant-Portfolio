import { randomUUID } from "node:crypto";
import { saveEnquiry } from "../../../lib/store.js";
import { limited } from "../../../lib/guard.js";
import { profile, services } from "../../../content/profile.js";

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error, status, fields) => Response.json({ error, fields }, { status });

export async function POST(req) {
  if (limited(req, "contact", 5, 10 * 60 * 1000)) return fail("Too many messages. Try again in a few minutes.", 429);

  if (Number(req.headers.get("content-length")) > 20000) return fail("That message is too long.", 413);
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("The message could not be read.", 400);
  if (body.website) return Response.json({ ok: true }); // honeypot

  const entry = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 30),
    service: clean(body.service, 100),
    date: clean(body.date, 20),
    city: clean(body.city, 100),
    message: clean(body.message, 3000),
  };

  const fields = {};
  if (entry.name.length < 2) fields.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) fields.email = "Enter a valid email address.";
  if (entry.message.length < 10) fields.message = "Add a few words about the event (10 characters or more).";
  if (entry.service && !["Something else", ...services.map((s) => s.title)].includes(entry.service)) fields.service = "Pick a service from the list.";
  if (Object.keys(fields).length) return fail("Check the highlighted fields.", 422, fields);

  Object.assign(entry, { id: randomUUID(), receivedAt: new Date().toISOString() });

  try {
    await saveEnquiry(entry);
  } catch (err) {
    console.error("save failed", err);
    return fail(`Your message was not saved. Email ${profile.email} instead.`, 503);
  }

  await notify(entry).catch((err) => console.error("notify failed", err));
  return Response.json({ ok: true });
}

// Email alert. Runs only when RESEND_API_KEY is set.
async function notify(e) {
  if (!process.env.RESEND_API_KEY) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Portfolio <onboarding@resend.dev>",
      to: process.env.MAIL_TO || profile.email,
      reply_to: e.email,
      subject: `New enquiry from ${e.name}`,
      text: [`Name: ${e.name}`, `Email: ${e.email}`, `Phone: ${e.phone}`, `Service: ${e.service}`, `Date: ${e.date}`, `City: ${e.city}`, "", e.message].join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}
