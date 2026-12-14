import { CarFront, Database, Lock, MonitorSmartphone, Search, Server, SquarePen } from "lucide-react";
import Scena from "../components/Scena.jsx";
import styles from "./DesprePage.module.css";

const STRATURI = [
  { Icon: MonitorSmartphone, nume: "Interfața", tehnologii: "React, Vite, React Router și CSS Modules" },
  { Icon: Server, nume: "API-ul propriu", tehnologii: "Node.js cu Express" },
  { Icon: Database, nume: "Baza de date", tehnologii: "MariaDB" },
];

const FUNCTII = [
  { Icon: SquarePen, titlu: "Evidența intervențiilor", text: "Poți adăuga intervenții de mecanică, electronică sau estetică, le poți marca drept efectuate și le poți șterge. Titlul fiecărei intervenții deschide pagina sa de detaliu, unde intervenția poate fi editată sau ștearsă." },
  { Icon: CarFront, titlu: "Starea mașinii dintr-o privire", text: "Planul mașinii arată câte intervenții are fiecare sistem, iar becul galben înseamnă că mai e ceva de făcut." },
  { Icon: Search, titlu: "Căutare și filtre", text: "Lista se poate filtra după sistem și după stare sau se poate căuta după text, cu sau fără diacritice." },
  { Icon: Lock, titlu: "Date separate pe cont", text: "Fiecare utilizator își creează un cont și vede doar propriile intervenții. Parolele sunt salvate ca hash bcrypt, iar sesiunea folosește un token JWT." },
];

export default function DesprePage() {
  return (
    <article className={styles.about}>
      <Scena className={styles.scena}>
        <h2>Despre AutoTrack</h2>
        <p>AutoTrack este o aplicație pentru evidența mentenanței, reparațiilor și modificărilor unei mașini, realizată în cadrul proiectului de Tehnologii Web.</p>
      </Scena>

      <div className={styles.coloane}>
        <section>
          <h3>Ce poți face</h3>
          <ul className={styles.functii}>
            {FUNCTII.map(({ Icon, titlu, text }) => (
              <li key={titlu}>
                <Icon size={22} aria-hidden="true" />
                <div><h4>{titlu}</h4><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h3>Cum este construită</h3>
          <ol className={styles.straturi}>
            {STRATURI.map(({ Icon, nume, tehnologii }) => (
              <li key={nume}>
                <span><Icon size={20} aria-hidden="true" /></span>
                <div><h4>{nume}</h4><p>{tehnologii}</p></div>
              </li>
            ))}
          </ol>
          <p className={styles.docker}>Toate trei pornesc împreună, cu Docker Compose.</p>
          <p className={styles.autor}>Autor: Vlad Robert-Daniel · Grupa 633AB</p>
        </section>
      </div>
    </article>
  );
}
