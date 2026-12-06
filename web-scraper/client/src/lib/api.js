
import { buildRecord } from "./demoScraper.js";

const KEY = "ws_history_v1";
const TOKEN_KEY = "ws_token";
const USER_KEY = "ws_user";

const seed = [
  { _id: "s1", url: "https://books.toscrape.com", daysAgo: 2 },
  { _id: "s2", url: "https://webscraper.io", daysAgo: 2 },
  { _id: "s3", url: "https://quotes.toscrape.com", daysAgo: 1 },
  { _id: "s4", url: "https://en.wikipedia.org", daysAgo: 1 },
  { _id: "s5", url: "https://example.com", daysAgo: 0 },
];

// Authentication helpers
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

function saveAuth(data) {
  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
}

export function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// API request helper
async function call(path, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(path, { ...options, headers });
  const body = await res.json().catch(() => null);

  if (body === null || res.status === 503) {
    throw new Error("offline");
  }

  if (!res.ok) {
    throw new Error(body.message || "Request failed");
  }

  return body;
}

// Register a new user
export async function registerUser(userData) {
  const body = await call("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

  saveAuth(body);
  return body.user;
}

// Login an existing user
export async function loginUser(credentials) {
  const body = await call("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  saveAuth(body);
  return body.user;
}

// Browser storage helpers
function readLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}

  const list = seed.map(({ _id, url, daysAgo }) => {
    const rec = buildRecord(url);
    rec._id = _id;
    rec.scrapedDate = new Date(
      Date.now() - daysAgo * 86400000 - Math.random() * 3e7
    ).toISOString();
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

const isOffline = (e) =>
  e.message === "offline" ||
  e instanceof TypeError ||
  /JSON|Failed to fetch/i.test(e.message);

// Scrape a website
export async function scrape(url) {
  try {
    const body = await call("/api/scrape", {
      method: "POST",
      body: JSON.stringify({ url }),
    });

    return { record: body.data, source: "mongodb" };
  } catch (e) {
    if (!isOffline(e)) throw e;

    const rec = buildRecord(url);
    rec._id = "l" + Date.now();
    writeLocal([rec, ...readLocal()]);

    return { record: rec, source: "browser" };
  }
}

// Get scraping history
export async function getHistory() {
  try {
    const body = await call("/api/history");
    return { records: body.data, source: "mongodb" };
  } catch (e) {
    if (!isOffline(e)) throw e;

    const list = readLocal().sort(
      (a, b) => new Date(b.scrapedDate) - new Date(a.scrapedDate)
    );

    return { records: list, source: "browser" };
  }
}

// Get one scraping record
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

// Delete a scraping record
export async function deleteRecord(id) {
  try {
    await call(`/api/history/${id}`, { method: "DELETE" });
  } catch (e) {
    if (!isOffline(e)) throw e;

    writeLocal(readLocal().filter((r) => r._id !== id));
  }
}
