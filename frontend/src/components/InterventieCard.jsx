import { Link } from "react-router-dom";
import { Wrench, Zap, Sparkles } from "lucide-react";
import { ETICHETE_TIP } from "../constants.js";
import styles from "./InterventieCard.module.css";

const ICONITE_TIP = { mecanica: Wrench, electronica: Zap, estetica: Sparkles };

export default function InterventieCard({ interventie, onToggle, onDelete, index = 0, busy = false }) {
  const IconitaTip = ICONITE_TIP[interventie.tip] ?? Wrench;
  return (
    <li style={{ "--i": Math.min(index, 8) }} data-testid="item" data-id={interventie.id} aria-busy={busy}
      className={interventie.efectuata ? `${styles.card} ${styles.done}` : styles.card}>
      <div className={styles.main}>
        <input type="checkbox" data-testid="item-toggle" disabled={busy}
          checked={interventie.efectuata} onChange={() => onToggle(interventie.id)}
          aria-label={`Marchează ${interventie.titlu}`} />
        <div>
          <h3><Link to={`/interventii/${encodeURIComponent(interventie.id)}`} className={styles.title} data-testid="item-link">
            {interventie.titlu}
          </Link></h3>
          <div className={styles.meta}>
            <span className={`badge badge-${interventie.tip}`}>
              <IconitaTip size={14} aria-hidden="true" />{ETICHETE_TIP[interventie.tip] ?? interventie.tip}
            </span>
            {interventie.sistem_nume && (
              <span className={styles.sistem}>{interventie.sistem_nume}</span>
            )}
          </div>
          {interventie.descriere && <p className={styles.descriere}>{interventie.descriere}</p>}
        </div>
      </div>
      <div className={styles.actions}>
        <span className={interventie.efectuata ? "stare stare-efectuata" : "stare"}>
          {interventie.efectuata ? "Efectuată" : "În așteptare"}
        </span>
        <button className={`btn-danger ${styles.delete}`} type="button" data-testid="item-delete" disabled={busy}
          onClick={() => onDelete(interventie.id)} aria-label={`Șterge ${interventie.titlu}`}>Șterge</button>
      </div>
    </li>
  );
}
