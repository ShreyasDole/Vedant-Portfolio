import { createHash, timingSafeEqual } from "node:crypto";

// Per-instance limiter: slows bursts, not a hard global quota.
const hits = new Map();
export function limited(req, bucket, max, windowMs) {
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

export function isAdmin(req) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return false;
  const given = (req.headers.get("authorization") || "").replace(/^Bearer /, "");
  const h = (s) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(given), h(secret));
}
