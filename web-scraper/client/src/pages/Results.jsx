import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getRecord } from "../lib/api.js";

export const fmtDate = (iso) =>
  new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default function Results() {
  const { id } = useParams();
  const [rec, setRec] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("headings");

  useEffect(() => {
    getRecord(id).then(setRec).catch((e) => setError(e.message));
  }, [id]);

  if (error) {
    return (
      <div className="page">
        <div className="card empty">
          <p>{error}</p>
          <Link to="/history" className="btn primary">Back to History</Link>
        </div>
      </div>
    );
  }
  if (!rec) return <div className="page"><p className="muted">Loading…</p></div>;

  const tabs = [
    { key: "headings", label: "Headings", count: rec.headings.length },
    { key: "links", label: "Links", count: rec.links.length },
    { key: "products", label: "Products", count: rec.products.length },
  ];

  return (
    <div className="page">
      <Link to="/history" className="back">← Back to History</Link>
      <h2 className="page-title">Scrape Report</h2>

      <div className="summary">
        <div className="card stat">
          <span className="stat-label">Website URL</span>
          <a className="stat-value mono" href={rec.url} target="_blank" rel="noreferrer">{rec.url}</a>
        </div>
        <div className="card stat">
          <span className="stat-label">Page Title</span>
          <span className="stat-value">{rec.pageTitle}</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Date and Time</span>
          <span className="stat-value">{fmtDate(rec.scrapedDate)}</span>
        </div>
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            className={"tab" + (tab === t.key ? " active" : "")}
            onClick={() => setTab(t.key)}
          >
            {t.label} <span className="count">{t.count}</span>
          </button>
        ))}
      </div>

      <div className="card panel">
        {tab === "headings" && (
          <ul className="rows">
            {rec.headings.map((h, i) => (
              <li key={i}>
                <span className={"tag " + h.level.toLowerCase()}>{h.level}</span>
                <span style={{ paddingLeft: (parseInt(h.level[1]) - 1) * 14 }}>{h.text}</span>
              </li>
            ))}
          </ul>
        )}
        {tab === "links" && (
          <ul className="rows">
            {rec.links.map((l, i) => (
              <li key={i}>
                <span className="tag link">#{i + 1}</span>
                <a className="mono" href={l} target="_blank" rel="noreferrer">{l}</a>
              </li>
            ))}
          </ul>
        )}
        {tab === "products" &&
          (rec.products.length ? (
            <div className="table-wrap">
              <table>
                <thead><tr><th>#</th><th>Product</th><th>Price</th><th>Rating</th></tr></thead>
                <tbody>
                  {rec.products.map((p, i) => (
                    <tr key={i}><td>{i + 1}</td><td>{p.name}</td><td>{p.price}</td><td>{p.rating}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="muted">No products were found on this page.</p>
          ))}
      </div>
    </div>
  );
}
