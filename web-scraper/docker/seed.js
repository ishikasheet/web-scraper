// Run inside mongosh:  load("/docker/seed.js")
// or from the host:    docker exec -i mongo-webscraper mongosh < docker/seed.js

use("webscraper");

db.createCollection("scraped_data");
db.scraped_data.deleteMany({});

db.scraped_data.insertMany([
  {
    url: "https://books.toscrape.com",
    pageTitle: "All products | Books to Scrape - Sandbox",
    scrapedDate: new Date("2026-10-09T10:15:00Z"),
    headings: [
      { level: "H1", text: "All products" },
      { level: "H2", text: "Books" },
      { level: "H3", text: "A Light in the Attic" },
      { level: "H3", text: "Sharp Objects" },
    ],
    links: [
      "https://books.toscrape.com/index.html",
      "https://books.toscrape.com/catalogue/category/books_1/index.html",
      "https://books.toscrape.com/catalogue/page-2.html",
    ],
    products: [
      { name: "A Light in the Attic", price: "£51.77", rating: "3 / 5" },
      { name: "Sharp Objects", price: "£47.82", rating: "4 / 5" },
    ],
  },
  {
    url: "https://webscraper.io",
    pageTitle: "Web Scraper - The #1 web scraping extension",
    scrapedDate: new Date("2026-10-09T14:40:00Z"),
    headings: [
      { level: "H1", text: "The most popular web scraping extension" },
      { level: "H2", text: "Start scraping in minutes" },
      { level: "H2", text: "Pricing" },
    ],
    links: [
      "https://webscraper.io/documentation",
      "https://webscraper.io/pricing",
      "https://webscraper.io/blog",
    ],
    products: [
      { name: "Lenovo ThinkPad T540p", price: "$1178.99", rating: "4 / 5" },
      { name: "HP 250 G6", price: "$520.99", rating: "5 / 5" },
    ],
  },
  {
    url: "https://quotes.toscrape.com",
    pageTitle: "Quotes to Scrape",
    scrapedDate: new Date("2026-10-10T08:05:00Z"),
    headings: [
      { level: "H1", text: "Quotes to Scrape" },
      { level: "H2", text: "Top Ten tags" },
    ],
    links: [
      "https://quotes.toscrape.com/login",
      "https://quotes.toscrape.com/tag/inspirational/",
    ],
    products: [],
  },
  {
    url: "https://en.wikipedia.org",
    pageTitle: "Wikipedia, the free encyclopedia",
    scrapedDate: new Date("2026-10-10T17:30:00Z"),
    headings: [
      { level: "H1", text: "Main Page" },
      { level: "H2", text: "Did you know ..." },
      { level: "H2", text: "On this day" },
    ],
    links: [
      "https://en.wikipedia.org/wiki/Web_scraping",
      "https://en.wikipedia.org/wiki/Special:Random",
    ],
    products: [],
  },
  {
    url: "https://example.com",
    pageTitle: "Example Domain",
    scrapedDate: new Date("2026-10-11T09:00:00Z"),
    headings: [{ level: "H1", text: "Example Domain" }],
    links: ["https://www.iana.org/domains/example"],
    products: [],
  },
]);

print("Inserted: " + db.scraped_data.countDocuments() + " documents");
