import { listEnquiries, deleteEnquiry } from "../../../lib/store.js";
import { isAdmin, limited } from "../../../lib/guard.js";

export const dynamic = "force-dynamic";

function gate(req) {
  if (limited(req, "admin", 30, 10 * 60 * 1000)) return Response.json({ error: "Too many tries. Wait a few minutes." }, { status: 429 });
  if (!isAdmin(req)) return Response.json({ error: "Wrong password." }, { status: 401 });
}

export async function GET(req) {
  return gate(req) || Response.json({ enquiries: await listEnquiries() }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(req) {
  const blocked = gate(req);
  if (blocked) return blocked;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!/^[0-9a-f-]{36}$/.test(id)) return Response.json({ error: "Unknown enquiry." }, { status: 400 });
  await deleteEnquiry(id);
  return Response.json({ ok: true });
}
