import Masina from "./Masina.jsx";
import styles from "./Scena.module.css";

// Ilustrație: mașina pe drum, noaptea. Pur decorativă.
export default function Scena({ children, className = "" }) {
  return (
    <div className={`${styles.scena} ${className}`}>
      {children && <div className={styles.text}>{children}</div>}
      <div className={styles.peisaj} aria-hidden="true">
        <div className={styles.dealuriDeparte} />
        <div className={styles.dealuriAproape} />
        <div className={styles.drum} />
        <div className={styles.masina}><span className={styles.lumina} /><Masina inMers /></div>
      </div>
    </div>
  );
}
