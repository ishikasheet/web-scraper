import { NavLink, Link } from "react-router-dom";
import { LogoMark } from "./Art.jsx";

export default function Navbar() {
  const cls = ({ isActive }) => "nav-link" + (isActive ? " active" : "");
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" aria-label="Web Scraper home">
          <LogoMark size={34} />
          <span className="brand-name">Web Scraper</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/history" className={cls}>History</NavLink>
          <NavLink to="/about" className={cls}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}
