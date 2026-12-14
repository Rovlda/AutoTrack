// Valorile fixe ale modelului, comune formularului, cardului și detaliului.
export const TIPURI = [
  { value: "mecanica", label: "Mecanică" },
  { value: "electronica", label: "Electronică" },
  { value: "estetica", label: "Estetică" },
];
export const ETICHETE_TIP = Object.fromEntries(TIPURI.map((tip) => [tip.value, tip.label]));
export const TITLU_MAX = 100;

// „o intervenție”, „5 intervenții”, „20 de intervenții”
export function numara(n) {
  if (n === 1) return "o intervenție";
  const rest = n % 100;
  return n > 0 && (rest === 0 || rest >= 20) ? `${n} de intervenții` : `${n} intervenții`;
}
