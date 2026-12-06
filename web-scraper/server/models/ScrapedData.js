
import mongoose from "mongoose";

const scrapedDataSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    pageTitle: {
      type: String,
      required: true,
    },
    scrapedDate: {
      type: Date,
      default: Date.now,
    },
    headings: [
      {
        level: String,
        text: String,
      },
    ],
    links: [String],
    products: [
      {
        name: String,
        price: String,
        rating: String,
      },
    ],
  },
  {
    timestamps: true,
    collection: "scraped_data",
  }
);

const ScrapedData = mongoose.model("ScrapedData", scrapedDataSchema);

export default ScrapedData;
