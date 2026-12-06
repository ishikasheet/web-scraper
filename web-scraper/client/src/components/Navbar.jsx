
import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { LogoMark } from "./Art.jsx";
import { getCurrentUser, getToken, logoutUser } from "../lib/api.js";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const user = loggedIn ? getCurrentUser() : null;

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setLoggedIn(!!getToken());
  }, [location.pathname]);

  const cls = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  function handleLogout() {
    logoutUser();
    setLoggedIn(false);
    navigate("/login", { replace: true });
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" aria-label="Web Scraper home">
          <LogoMark size={34} />
          <span className="brand-name">Web Scraper</span>
        </Link>

        <nav className="nav-links">
          {loggedIn && (
            <>
              <NavLink to="/" end className={cls}>Home</NavLink>
              <NavLink to="/history" className={cls}>History</NavLink>
            </>
          )}

          <NavLink to="/about" className={cls}>About</NavLink>

          {loggedIn ? (
            <>
              <span className="nav-link">{user?.name || "User"}</span>
              <button className="btn small danger" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={cls}>Login</NavLink>
              <NavLink to="/register" className={cls}>Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
