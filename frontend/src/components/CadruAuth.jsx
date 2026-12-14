import Scena from "./Scena.jsx";
import styles from "./CadruAuth.module.css";

// Cadrul comun pentru autentificare și cont nou: ilustrația și formularul.
export default function CadruAuth({ titlu, intro, children }) {
  return (
    <section className={styles.cadru}>
      <Scena className={styles.scena}>
        <p className={styles.slogan}>Istoricul mașinii tale, într-un singur loc.</p>
        <p className={styles.detalii}>Reparații, revizii și modificări, pe fiecare sistem al mașinii.</p>
      </Scena>
      <div className={styles.formular}>
        <h2>{titlu}</h2>
        <p className={styles.intro}>{intro}</p>
        {children}
      </div>
    </section>
  );
}
