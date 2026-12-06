import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHistory, deleteRecord } from "../lib/api.js";
import { fmtDate } from "./Results.jsx";

export default function History() {
  const [records, setRecords] = useState(null);
  const [source, setSource] = useState("");
  const [confirmId, setConfirmId] = useState(null);

  const load = () => getHistory().then(({ records, source }) => { setRecords(records); setSource(source); });
  useEffect(() => { load(); }, []);

  async function remove() {
    await deleteRecord(confirmId);
    setConfirmId(null);
    load();
  }

  return (
    <div className="page">
      <h2 className="page-title">Scraping History</h2>
      <p className="muted sub">
        Previously scraped websites.{" "}
        {source && <span className={"badge " + source}>Saved in {source === "mongodb" ? "MongoDB" : "this browser"}</span>}
      </p>

      <div className="card table-wrap">
        {records === null ? (
          <p className="muted pad">Loading…</p>
        ) : records.length === 0 ? (
          <div className="empty">
            <p>No reports yet.</p>
            <Link to="/" className="btn primary">Scrape a website</Link>
          </div>
        ) : (
          <table>
            <thead>
              <tr><th>#</th><th>Website URL</th><th>Page Title</th><th>Scraped On</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {records.map((r, i) => (
                <tr key={r._id}>
                  <td>{i + 1}</td>
                  <td className="mono url-cell">{r.url}</td>
                  <td>{r.pageTitle}</td>
                  <td className="nowrap">{fmtDate(r.scrapedDate)}</td>
                  <td className="nowrap">
                    <Link to={`/results/${r._id}`} className="btn small primary">View</Link>{" "}
                    <button className="btn small danger" onClick={() => setConfirmId(r._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {confirmId && (
        <div className="overlay" onClick={() => setConfirmId(null)}>
          <div className="modal card" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h3>Delete this report?</h3>
            <p className="muted">This removes the record from the database and cannot be undone.</p>
            <div className="actions end">
              <button className="btn ghost" onClick={() => setConfirmId(null)}>Cancel</button>
              <button className="btn danger solid" onClick={remove}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
