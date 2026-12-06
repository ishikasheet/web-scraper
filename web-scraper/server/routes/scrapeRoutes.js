
import express from "express";
import mongoose from "mongoose";
import { buildRecord } from "../demoScraper.js";
import ScrapedData from "../models/ScrapedData.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all scraping routes
router.use(authMiddleware);

// Scrape a website and save its record
router.post("/scrape", async (req, res) => {
  try {
    const record = buildRecord(req.body?.url);

    const savedRecord = await ScrapedData.create({
      ...record,
      user: req.userId,
    });

    res.status(201).json({
      success: true,
      data: savedRecord,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// Get logged-in user's scraping history
router.get("/history", async (req, res) => {
  try {
    const records = await ScrapedData.find({
      user: req.userId,
    }).sort({ scrapedDate: -1 });

    res.json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not retrieve scraping history",
    });
  }
});

// Get one record
router.get("/history/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid record ID",
      });
    }

    const record = await ScrapedData.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    res.json({
      success: true,
      data: record,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not retrieve record",
    });
  }
});

// Delete one record
router.delete("/history/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid record ID",
      });
    }

    const record = await ScrapedData.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    res.json({
      success: true,
      message: "Record deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not delete record",
    });
  }
});

export default router;
