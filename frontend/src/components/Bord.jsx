import { Plus } from "lucide-react";
import { numara } from "../constants.js";
import Masina from "./Masina.jsx";
import Turometru from "./Turometru.jsx";
import styles from "./Bord.module.css";

// Partea de sus a paginii principale: starea mașinii dintr-o privire.
export default function Bord({ nume, interventii, sisteme, loading, sistemActiv, onAlegeSistem, onAdauga }) {
  const total = interventii.length;
  const efectuate = interventii.filter((i) => i.efectuata).length;
  const inAsteptare = total - efectuate;
  const puncte = sisteme.map((s) => {
    const aleSistemului = interventii.filter((i) => i.sistem_id === s.id);
    return {
      ...s,
      total: aleSistemului.length,
      inAsteptare: aleSistemului.filter((i) => !i.efectuata).length,
    };
  });

  let mesaj = `Mai ai ${numara(inAsteptare)} de făcut.`;
  if (loading) mesaj = "Verificăm starea mașinii…";
  else if (total === 0) mesaj = "Adaugă prima intervenție ca să începi istoricul mașinii.";
  else if (inAsteptare === 0) mesaj = "Totul e la zi. Drum bun!";

  return (
    <section className={styles.bord} aria-label="Starea mașinii">
      <div className={styles.stare}>
        <h2>Salut, {nume.split(" ")[0]}!</h2>
        <p className={styles.mesaj}>{mesaj}</p>
        <div className={styles.cadran}>
          <div className={styles.turometru}>
            <Turometru procent={total ? Math.round((efectuate / total) * 100) : 0} />
          </div>
          <dl className={styles.cifre}>
            <div><dt>Efectuate</dt><dd>{efectuate}</dd></div>
            <div><dt>În așteptare</dt><dd className={inAsteptare ? styles.martor : undefined}>{inAsteptare}</dd></div>
          </dl>
        </div>
        <button type="button" className={styles.adauga} onClick={onAdauga}>
          <Plus size={18} aria-hidden="true" />Intervenție nouă
        </button>
      </div>
      <div className={styles.plan}>
        <Masina puncte={puncte} activ={sistemActiv} onAlege={onAlegeSistem} />
        <p className={styles.indiciu}>Apasă pe un sistem ca să vezi doar intervențiile lui.</p>
      </div>
    </section>
  );
}
