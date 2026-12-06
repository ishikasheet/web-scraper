// Talks to the Express API. If the API (or MongoDB) is not running, the app
// falls back to browser storage so the frontend can still be demonstrated.
import { buildRecord } from "./demoScraper.js";

const KEY = "ws_history_v1";

const seed = [
  { _id: "s1", url: "https://books.toscrape.com", daysAgo: 2 },
  { _id: "s2", url: "https://webscraper.io", daysAgo: 2 },
  { _id: "s3", url: "https://quotes.toscrape.com", daysAgo: 1 },
  { _id: "s4", url: "https://en.wikipedia.org", daysAgo: 1 },
  { _id: "s5", url: "https://example.com", daysAgo: 0 },
];

function readLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const list = seed.map(({ _id, url, daysAgo }) => {
    const rec = buildRecord(url);
    rec._id = _id;
    rec.scrapedDate = new Date(Date.now() - daysAgo * 86400000 - Math.random() * 3e7).toISOString();
    return rec;
  });
  writeLocal(list);
  return list;
}

function writeLocal(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

async function call(path, options) {
  const res = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
  const body = await res.json().catch(() => null);
  // No JSON body or 503 means the API / database is not running.
  if (body === null || res.status === 503) throw new Error("offline");
  if (!res.ok) throw new Error(body.message || "Request failed");
  return body;
}

const isOffline = (e) => e.message === "offline" || e instanceof TypeError || /JSON|Failed to fetch/i.test(e.message);

export async function scrape(url) {
  try {
    const body = await call("/api/scrape", { method: "POST", body: JSON.stringify({ url }) });
    return { record: body.data, source: "mongodb" };
  } catch (e) {
    if (!isOffline(e)) throw e;
    const rec = buildRecord(url); // throws a friendly message for bad URLs
    rec._id = "l" + Date.now();
    writeLocal([rec, ...readLocal()]);
    return { record: rec, source: "browser" };
  }
}

export async function getHistory() {
  try {
    const body = await call("/api/history");
    return { records: body.data, source: "mongodb" };
  } catch (e) {
    if (!isOffline(e)) throw e;
    const list = readLocal().sort((a, b) => new Date(b.scrapedDate) - new Date(a.scrapedDate));
    return { records: list, source: "browser" };
  }
}

export async function getRecord(id) {
  try {
    const body = await call(`/api/history/${id}`);
    return body.data;
  } catch (e) {
    if (!isOffline(e)) throw e;
    const rec = readLocal().find((r) => r._id === id);
    if (!rec) throw new Error("Record not found");
    return rec;
  }
}

export async function deleteRecord(id) {
  try {
    await call(`/api/history/${id}`, { method: "DELETE" });
  } catch (e) {
    if (!isOffline(e)) throw e;
    writeLocal(readLocal().filter((r) => r._id !== id));
  }
}
