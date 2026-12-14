import { Search, X } from "lucide-react";
import styles from "./Filtre.module.css";

const STARI = [
  { value: "toate", label: "Toate" },
  { value: "asteptare", label: "În așteptare" },
  { value: "efectuate", label: "Efectuate" },
];

export default function Filtre({ stare, onStare, cautare, onCautare, sistem, onStergeSistem }) {
  return (
    <div className={styles.filtre}>
      <div className={styles.cautare}>
        <Search size={18} aria-hidden="true" />
        <input type="search" value={cautare} onChange={(e) => onCautare(e.target.value)}
          placeholder="Caută în listă" aria-label="Caută în listă" />
      </div>
      <div className={styles.stari} role="group" aria-label="Filtrează după stare">
        {STARI.map((s) => (
          <button key={s.value} type="button" aria-pressed={stare === s.value}
            onClick={() => onStare(s.value)}>{s.label}</button>
        ))}
      </div>
      {sistem && (
        <button type="button" className={styles.sistem} onClick={onStergeSistem}
          aria-label={`Elimină filtrul ${sistem.nume}`}>
          Sistem: {sistem.nume}<X size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
