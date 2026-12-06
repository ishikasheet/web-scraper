import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HeroArt } from "../components/Art.jsx";
import { scrape } from "../lib/api.js";

const QUICK_PICKS = ["books.toscrape.com", "quotes.toscrape.com", "en.wikipedia.org", "github.com"];

export default function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!url.trim()) {
      setError("Please enter a website URL first.");
      return;
    }
    setLoading(true);
    try {
      // short pause so the loading state is visible, like a real scrape
      await new Promise((r) => setTimeout(r, 700));
      const { record } = await scrape(url);
      navigate(`/results/${record._id}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  function reset() {
    setUrl("");
    setError("");
  }

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Page data, in one look</p>
        <h1>Web Scraper</h1>
        <p className="lead">
          Paste a website address and get its page title, headings, links and products
          in a clean report. Every report is saved so you can open it again from History.
        </p>

        <form className="card scrape-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="url">Website URL</label>
          <input
            id="url"
            type="text"
            inputMode="url"
            placeholder="https://www.example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-invalid={!!error}
            autoComplete="off"
          />
          {error && <p className="field-error" role="alert">{error}</p>}
          <div className="actions">
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? <><span className="spinner" /> Scraping…</> : "Scrape Website"}
            </button>
            <button type="button" className="btn ghost" onClick={reset} disabled={loading}>
              Clear
            </button>
          </div>
          <div className="chips" aria-label="Try a sample site">
            <span>Try:</span>
            {QUICK_PICKS.map((s) => (
              <button type="button" key={s} className="chip" onClick={() => { setUrl("https://" + s); setError(""); }}>
                {s}
              </button>
            ))}
          </div>
        </form>
      </div>
      <div className="hero-visual">
        <HeroArt />
      </div>
    </section>
  );
}
