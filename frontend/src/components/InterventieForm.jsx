import { useRef, useState } from "react";

import { TIPURI, TITLU_MAX } from "../constants.js";
import styles from "./InterventieForm.module.css";

const DESCRIERE_MAX = 500;
const GOL = { titlu: "", tip: "mecanica", sistem_id: null, descriere: "", efectuata: false };

// Folosit și la adăugare (pagina cu lista), și la editare (pagina de detaliu).
export default function InterventieForm({
  sisteme = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă intervenția",
  resetDupaSalvare = true,
  arataStatus = false,
  disabled = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [tip, setTip] = useState(initial.tip);
  const [sistemId, setSistemId] = useState(initial.sistem_id ?? null);
  const [descriere, setDescriere] = useState(initial.descriere ?? "");
  const [efectuata, setEfectuata] = useState(initial.efectuata);
  const [eroare, setEroare] = useState("");
  const [campInvalid, setCampInvalid] = useState("");
  const [trimite, setTrimite] = useState(false);
  const inCurs = useRef(false);

  function valideaza() {
    const titluCurat = titlu.trim();
    if (!titluCurat) return ["Titlul intervenției este obligatoriu.", "titlu"];
    if (titluCurat.length > TITLU_MAX) {
      return [`Titlul poate avea maximum ${TITLU_MAX} de caractere.`, "titlu"];
    }
    if (!TIPURI.some((t) => t.value === tip)) return ["Alege un tip valid de intervenție.", "tip"];
    if (descriere.trim().length > DESCRIERE_MAX) {
      return [`Descrierea poate avea maximum ${DESCRIERE_MAX} de caractere.`, "descriere"];
    }
    return ["", ""];
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (inCurs.current || disabled) return;
    const [mesaj, camp] = valideaza();
    setEroare(mesaj);
    setCampInvalid(camp);
    if (mesaj) return;

    inCurs.current = true;
    setTrimite(true);
    try {
      // Nu trimitem id: acesta este atribuit de server.
      await onSubmit({
        titlu: titlu.trim(),
        tip,
        sistem_id: sistemId,
        descriere: descriere.trim() || null,
        efectuata,
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setTip(GOL.tip);
        setSistemId(GOL.sistem_id);
        setDescriere(GOL.descriere);
        setEfectuata(GOL.efectuata);
      }
    } catch (err) {
      setEroare(`Intervenția nu a fost salvată: ${err.message}`);
    } finally {
      inCurs.current = false;
      setTrimite(false);
    }
  }

  const blocat = trimite || disabled;
  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate
      data-testid="form" aria-busy={trimite}>
      <label htmlFor="interventie-titlu">Titlul intervenției</label>
      <input id="interventie-titlu" type="text" value={titlu}
        onChange={(e) => setTitlu(e.target.value)}
        placeholder="Ex: Schimb ulei motor" required
        disabled={blocat}
        aria-invalid={campInvalid === "titlu"}
        aria-describedby={campInvalid === "titlu" ? "form-error" : "titlu-ajutor"}
        data-testid="form-title" />
      <small id="titlu-ajutor">Maximum 100 de caractere, fără spațiile de la capete.</small>
      <label htmlFor="interventie-tip">Tipul intervenției</label>
      <select id="interventie-tip" value={tip}
        onChange={(e) => setTip(e.target.value)} disabled={blocat}
        aria-invalid={campInvalid === "tip"}
        aria-describedby={campInvalid === "tip" ? "form-error" : undefined}
        data-testid="form-tip">
        {TIPURI.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
      </select>
      <label htmlFor="interventie-sistem">Sistem</label>
      {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
      <select id="interventie-sistem" value={sistemId ?? ""}
        onChange={(e) => setSistemId(e.target.value === "" ? null : Number(e.target.value))}
        disabled={blocat} data-testid="form-sistem_id">
        <option value="">Fără sistem</option>
        {sisteme.map((s) => <option key={s.id} value={s.id}>{s.nume}</option>)}
      </select>
      <label htmlFor="interventie-descriere">Descriere (opțional)</label>
      <textarea id="interventie-descriere" value={descriere} rows={3}
        onChange={(e) => setDescriere(e.target.value)} disabled={blocat}
        aria-invalid={campInvalid === "descriere"}
        aria-describedby={campInvalid === "descriere" ? "form-error" : undefined}
        data-testid="form-descriere" />
      {arataStatus && (
        <label className={styles.checkbox}>
          <input type="checkbox" checked={efectuata}
            onChange={(e) => setEfectuata(e.target.checked)} disabled={blocat}
            data-testid="form-efectuata" />
          Efectuată
        </label>
      )}
      {eroare && <p id="form-error" className="error" role="alert"
        data-testid="form-error">{eroare}</p>}
      <button className="btn" type="submit" disabled={blocat} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}
