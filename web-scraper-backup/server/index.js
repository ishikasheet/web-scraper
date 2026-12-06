import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";
import { buildRecord } from "./demoScraper.js";

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "webscraper";
const COLLECTION = process.env.COLLECTION || "scraped_data";

const app = express();
app.use(cors());
app.use(express.json());

let collection = null; // set once MongoDB is connected

async function connectMongo() {
  const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 3000 });
  try {
    await client.connect();
    collection = client.db(DB_NAME).collection(COLLECTION);
    console.log(`MongoDB connected -> ${DB_NAME}.${COLLECTION}`);
  } catch (err) {
    console.warn("MongoDB not reachable:", err.message);
    console.warn("Start the Docker container and restart the server.");
  }
}

const needDb = (req, res, next) =>
  collection ? next() : res.status(503).json({ success: false, message: "Database not connected" });

const toClient = (doc) => ({ ...doc, _id: String(doc._id) });

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: collection ? "connected" : "disconnected", time: new Date().toISOString() });
});

app.post("/api/scrape", needDb, async (req, res) => {
  try {
    const record = buildRecord(req.body?.url);
    const { insertedId } = await collection.insertOne(record);
    res.status(201).json({ success: true, data: toClient({ ...record, _id: insertedId }) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

app.get("/api/history", needDb, async (req, res) => {
  const docs = await collection.find({}).sort({ scrapedDate: -1 }).toArray();
  res.json({ success: true, count: docs.length, data: docs.map(toClient) });
});

app.get("/api/history/:id", needDb, async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
  const doc = await collection.findOne({ _id: new ObjectId(req.params.id) });
  if (!doc) return res.status(404).json({ success: false, message: "Record not found" });
  res.json({ success: true, data: toClient(doc) });
});

app.delete("/api/history/:id", needDb, async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
  const { deletedCount } = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
  if (!deletedCount) return res.status(404).json({ success: false, message: "Record not found" });
  res.json({ success: true, message: "Record deleted" });
});

connectMongo().then(() => app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`)));
