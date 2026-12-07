import styles from "./DesprePage.module.css";

export default function DesprePage() {
  return (
    <section className={`panel ${styles.about}`}>
      <h2>Despre AutoTrack</h2>
      <p>AutoTrack este o aplicație pentru evidența mentenanței, reparațiilor și modificărilor unei mașini, realizată în cadrul proiectului de Tehnologii Web.</p>
      <p>Poți adăuga intervenții de mecanică, electronică sau estetică, le poți marca drept efectuate și le poți șterge. Titlul fiecărei intervenții deschide pagina sa de detaliu, unde intervenția poate fi editată sau ștearsă.</p>
      <p>Fiecare utilizator își creează un cont și vede doar propriile intervenții. Parolele sunt salvate ca hash bcrypt, iar sesiunea folosește un token JWT.</p>
      <p>Aplicația folosește React, Vite, React Router și CSS Modules. Datele sunt servite de un API propriu, scris în Node.js cu Express, și sunt păstrate într-o bază de date MariaDB.</p>
      <p>Autor: Vlad Robert-Daniel · Grupa 633AB</p>
    </section>
  );
}
