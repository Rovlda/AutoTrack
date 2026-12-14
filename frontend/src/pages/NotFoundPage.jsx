import { Link } from "react-router-dom";
import Scena from "../components/Scena.jsx";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <section className={styles.notFound} data-testid="not-found">
      <Scena className={styles.scena}>
        <p className={styles.code}>404</p>
        <h2>Pagina nu există</h2>
        <p>Adresa cerută nu corespunde unei pagini AutoTrack.</p>
        <Link to="/">Înapoi la intervenții</Link>
      </Scena>
    </section>
  );
}
