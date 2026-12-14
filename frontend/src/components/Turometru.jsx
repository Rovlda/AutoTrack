import styles from "./Turometru.module.css";

const LINIUTE = Array.from({ length: 11 }, (_, i) => -120 + i * 24);

// Procentul de intervenții efectuate, arătat ca un turometru (-120° … 120°)
export default function Turometru({ procent }) {
  return (
    <svg viewBox="8 8 184 142" className={styles.turometru} role="img"
      aria-label={`${procent}% din intervenții sunt efectuate`}>
      <path className={styles.fundal} d="M30.7 140A80 80 0 1 1 169.3 140" />
      <path className={styles.valoare} d="M30.7 140A80 80 0 1 1 169.3 140"
        pathLength="100" strokeDasharray={`${procent} 100`} opacity={procent ? 1 : 0} />
      {LINIUTE.map((unghi, i) => (
        <path key={unghi} className={styles.liniuta} transform={`rotate(${unghi} 100 100)`}
          d={i % 5 === 0 ? "M100 34V45" : "M100 34V39"} />
      ))}
      <g className={styles.ac} style={{ transform: `rotate(${-120 + procent * 2.4}deg)` }}>
        <path d="M97 100L99.2 46H100.8L103 100Z" />
      </g>
      <circle cx="100" cy="100" r="7" className={styles.ax} />
      <text x="100" y="142" textAnchor="middle" className={styles.procent}>{procent}%</text>
    </svg>
  );
}
