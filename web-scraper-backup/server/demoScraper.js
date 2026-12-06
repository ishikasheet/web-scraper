// Demo-mode scraper: builds a realistic "scraped" record for a URL.
// The assignment says real backend scraping is not required, so known
// practice sites return curated sample data and unknown sites get a
// generic record built from the hostname.

const CATALOGUE = {
  "books.toscrape.com": {
    pageTitle: "All products | Books to Scrape - Sandbox",
    headings: [
      { level: "H1", text: "All products" },
      { level: "H2", text: "Books" },
      { level: "H3", text: "A Light in the Attic" },
      { level: "H3", text: "Tipping the Velvet" },
      { level: "H3", text: "Soumission" },
      { level: "H3", text: "Sharp Objects" },
    ],
    links: [
      "https://books.toscrape.com/index.html",
      "https://books.toscrape.com/catalogue/category/books_1/index.html",
      "https://books.toscrape.com/catalogue/category/books/travel_2/index.html",
      "https://books.toscrape.com/catalogue/category/books/mystery_3/index.html",
      "https://books.toscrape.com/catalogue/page-2.html",
    ],
    products: [
      { name: "A Light in the Attic", price: "£51.77", rating: "3 / 5" },
      { name: "Tipping the Velvet", price: "£53.74", rating: "1 / 5" },
      { name: "Soumission", price: "£50.10", rating: "1 / 5" },
      { name: "Sharp Objects", price: "£47.82", rating: "4 / 5" },
    ],
  },
  "quotes.toscrape.com": {
    pageTitle: "Quotes to Scrape",
    headings: [
      { level: "H1", text: "Quotes to Scrape" },
      { level: "H2", text: "Top Ten tags" },
      { level: "H2", text: "Quotes by author" },
    ],
    links: [
      "https://quotes.toscrape.com/login",
      "https://quotes.toscrape.com/author/Albert-Einstein",
      "https://quotes.toscrape.com/tag/inspirational/",
      "https://quotes.toscrape.com/page/2/",
    ],
    products: [],
  },
  "webscraper.io": {
    pageTitle: "Web Scraper - The #1 web scraping extension",
    headings: [
      { level: "H1", text: "The most popular web scraping extension" },
      { level: "H2", text: "Start scraping in minutes" },
      { level: "H2", text: "Pricing" },
      { level: "H3", text: "Browser Extension" },
      { level: "H3", text: "Cloud Scraper" },
    ],
    links: [
      "https://webscraper.io/documentation",
      "https://webscraper.io/test-sites/e-commerce/allinone",
      "https://webscraper.io/pricing",
      "https://webscraper.io/blog",
    ],
    products: [
      { name: "Lenovo ThinkPad T540p", price: "$1178.99", rating: "4 / 5" },
      { name: "Asus VivoBook X441NA", price: "$295.99", rating: "3 / 5" },
      { name: "HP 250 G6", price: "$520.99", rating: "5 / 5" },
    ],
  },
  "en.wikipedia.org": {
    pageTitle: "Wikipedia, the free encyclopedia",
    headings: [
      { level: "H1", text: "Main Page" },
      { level: "H2", text: "From today's featured article" },
      { level: "H2", text: "Did you know ..." },
      { level: "H2", text: "In the news" },
      { level: "H2", text: "On this day" },
    ],
    links: [
      "https://en.wikipedia.org/wiki/Web_scraping",
      "https://en.wikipedia.org/wiki/Portal:Contents",
      "https://en.wikipedia.org/wiki/Special:Random",
      "https://en.wikipedia.org/wiki/Wikipedia:About",
    ],
    products: [],
  },
  "github.com": {
    pageTitle: "GitHub: Let's build from here",
    headings: [
      { level: "H1", text: "Build and ship software on a single, collaborative platform" },
      { level: "H2", text: "Collaboration" },
      { level: "H2", text: "Productivity" },
      { level: "H2", text: "Security" },
    ],
    links: [
      "https://github.com/features",
      "https://github.com/pricing",
      "https://github.com/explore",
      "https://github.com/login",
    ],
    products: [],
  },
  "example.com": {
    pageTitle: "Example Domain",
    headings: [{ level: "H1", text: "Example Domain" }],
    links: ["https://www.iana.org/domains/example"],
    products: [],
  },
};

export function normalizeUrl(input) {
  const raw = String(input || "").trim();
  if (!raw) throw new Error("Please enter a website URL.");
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  let parsed;
  try {
    parsed = new URL(withScheme);
  } catch {
    throw new Error("That does not look like a valid URL.");
  }
  if (!parsed.hostname.includes(".")) {
    throw new Error("Enter a full domain such as example.com.");
  }
  return parsed;
}

function titleCase(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function buildRecord(input) {
  const parsed = normalizeUrl(input);
  const host = parsed.hostname.replace(/^www\./, "");
  const known = CATALOGUE[host];
  const origin = `${parsed.protocol}//${parsed.hostname}`;

  if (known) {
    return {
      url: parsed.href,
      pageTitle: known.pageTitle,
      scrapedDate: new Date().toISOString(),
      headings: known.headings,
      links: known.links,
      products: known.products,
    };
  }

  const brand = titleCase(host.split(".")[0]);
  return {
    url: parsed.href,
    pageTitle: `${brand} - Home`,
    scrapedDate: new Date().toISOString(),
    headings: [
      { level: "H1", text: `Welcome to ${brand}` },
      { level: "H2", text: "About us" },
      { level: "H2", text: "Our services" },
      { level: "H2", text: "Contact" },
    ],
    links: [`${origin}/about`, `${origin}/services`, `${origin}/contact`, `${origin}/blog`],
    products: [],
  };
}

export const SAMPLE_SITES = Object.keys(CATALOGUE);
