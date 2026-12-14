import styles from "./Masina.module.css";

// Poziția fiecărui sistem pe desen, în procente din lățime și înălțime
const POZITII = {
  Motor: { left: "80%", top: "43%" },
  Transmisie: { left: "50%", top: "72%" },
  Interior: { left: "50%", top: "35%" },
  Exterior: { left: "16%", top: "50%" },
};
const SPITE = [0, 72, 144, 216, 288];

function Roata({ cx }) {
  return (
    <g className={styles.roata}>
      <circle cx={cx} cy="166" r="34" className={styles.anvelopa} />
      <circle cx={cx} cy="166" r="22" />
      {SPITE.map((unghi) => (
        <path key={unghi} d={`M${cx} 161V145`} transform={`rotate(${unghi} ${cx} 166)`} />
      ))}
      <circle cx={cx} cy="166" r="5" />
    </g>
  );
}

// Desenul mașinii, folosit singur (decorativ) sau cu puncte pentru sisteme.
// puncte: [{ id, nume, total, inAsteptare }]; onAlege face punctele apăsabile.
export default function Masina({ puncte = [], activ = null, onAlege, inMers = false }) {
  return (
    <div className={inMers ? `${styles.masina} ${styles.inMers}` : styles.masina}>
      <svg viewBox="0 0 640 210" className={styles.desen} aria-hidden="true">
        <path className={styles.caroserie} pathLength="1"
          d="M70 172C56 168 50 150 51 128C52 112 60 102 80 99L122 95C164 60 214 44 272 43C334 42 378 60 424 94C478 97 536 105 566 121C582 130 588 148 585 164L578 172H532A42 42 0 0 0 448 172H192A42 42 0 0 0 108 172Z" />
        <g className={styles.geamuri}>
          <path d="M266 55C222 57 184 70 152 96L266 97Z" />
          <path d="M282 55C328 56 362 69 400 97L282 97Z" />
        </g>
        <g className={styles.detalii}>
          <path d="M274 55V168M410 99C420 124 416 150 404 168M274 168H404" />
          <path d="M58 124C200 114 420 115 575 134" />
          <path d="M290 112H316" />
          <path d="M400 92C404 82 418 82 420 91" />
          <path d="M108 172H70M448 172H192M578 172H532" />
        </g>
        <path className={styles.far} d="M545 114C562 119 574 128 579 142L556 136Z" />
        <path className={styles.stop} d="M53 116C56 108 62 104 74 103L72 116Z" />
        {/* motor, cutie și cardan, ca într-un plan tehnic */}
        <g className={styles.mecanica}>
          <path d="M462 108H520V128H462ZM470 108V101H512V108M476 128V134H506V128" />
          <path d="M462 112L438 118V130L462 126M438 124L380 146H176L150 166" />
        </g>
        <Roata cx={150} />
        <Roata cx={490} />
      </svg>

      {puncte.filter((p) => POZITII[p.nume]).map((p) => {
        const clase = [styles.punct];
        if (p.inAsteptare > 0) clase.push(styles.asteapta);
        if (activ === p.id) clase.push(styles.activ);
        const continut = (
          <>
            <span className={styles.bec} aria-hidden="true" />
            {p.nume}
            {p.total !== undefined && <span className={styles.numar}>{p.total}</span>}
          </>
        );
        return onAlege ? (
          <button key={p.id} type="button" className={clase.join(" ")} style={POZITII[p.nume]}
            aria-pressed={activ === p.id}
            aria-label={`${p.nume}: ${p.total} în listă, ${p.inAsteptare} în așteptare`}
            onClick={() => onAlege(p.id)}>{continut}</button>
        ) : (
          <span key={p.id} className={clase.join(" ")} style={POZITII[p.nume]}>{continut}</span>
        );
      })}
    </div>
  );
}
