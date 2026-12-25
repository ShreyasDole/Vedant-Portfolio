// Enquiries live in a private Vercel Blob store in production, and in .data/ on your computer.
import { put, list, get, del } from "@vercel/blob";
import { mkdir, readFile, readdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const DIR = path.join(process.cwd(), ".data");
const PREFIX = "enquiries/";

export async function saveEnquiry(entry) {
  const name = `${entry.receivedAt.replace(/[:.]/g, "-")}-${entry.id}.json`;
  if (useBlob()) {
    await put(PREFIX + name, JSON.stringify(entry), { access: "private", contentType: "application/json" });
    return;
  }
  if (process.env.VERCEL) throw new Error("No storage configured");
  await mkdir(DIR, { recursive: true });
  await writeFile(path.join(DIR, name), JSON.stringify(entry));
}

export async function listEnquiries() {
  let rows = [];
  if (useBlob()) {
    const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
    rows = await Promise.all(blobs.map(async (b) => {
      const res = await get(b.pathname, { access: "private", useCache: false });
      return res ? new Response(res.stream).json() : null;
    }));
  } else if (!process.env.VERCEL) {
    const files = await readdir(DIR).catch(() => []);
    rows = await Promise.all(files.map(async (f) => JSON.parse(await readFile(path.join(DIR, f), "utf8"))));
  }
  return rows.filter(Boolean).sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
}

export async function deleteEnquiry(id) {
  if (useBlob()) {
    const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
    const hit = blobs.find((b) => b.pathname.endsWith(`-${id}.json`));
    if (hit) await del(hit.url);
    return;
  }
  const files = await readdir(DIR).catch(() => []);
  const hit = files.find((f) => f.endsWith(`-${id}.json`));
  if (hit) await unlink(path.join(DIR, hit));
}
