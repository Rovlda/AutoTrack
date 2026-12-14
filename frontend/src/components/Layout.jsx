import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { CarFront, Moon, Sun } from "lucide-react";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tema, setTema] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );
  useEffect(() => { document.documentElement.dataset.theme = tema; }, [tema]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <a href="#continut" className={styles.skip}>Sari la conținut</a>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.brand}><CarFront size={28} aria-hidden="true" /><h1>AutoTrack</h1></div>
          <nav className={styles.nav} data-testid="nav" aria-label="Navigație principală">
            {user && (
              <NavLink to="/" end className={navClass}>Intervenții</NavLink>
            )}
            <NavLink to="/despre" className={navClass}>Despre</NavLink>
            {!user && (
              <>
                <NavLink to="/login" className={navClass}>Autentificare</NavLink>
                <NavLink to="/register" className={navClass}>Cont nou</NavLink>
              </>
            )}
          </nav>
          <div className={styles.account}>
            {user && <span className={styles.user}>{user.nume}</span>}
            <button className={styles.themeToggle} type="button"
              aria-label={tema === "dark" ? "Mod luminos" : "Mod întunecat"}
              title={tema === "dark" ? "Mod luminos" : "Mod întunecat"}
              onClick={() => setTema((actuala) => actuala === "dark" ? "light" : "dark")}>
              {tema === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
            {user && (
              <button type="button" className={styles.logout} onClick={handleLogout} data-testid="logout">
                Ieșire
              </button>
            )}
          </div>
        </div>
      </header>
      <main id="continut" className={styles.main}><Outlet /></main>
      <footer className={styles.footer}>AutoTrack · Proiect Tehnologii Web · Vlad Robert-Daniel, 633AB</footer>
    </>
  );
}
