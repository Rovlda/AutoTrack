import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Bord from "../components/Bord.jsx";
import Filtre from "../components/Filtre.jsx";
import InterventieList from "../components/InterventieList.jsx";
import InterventieForm from "../components/InterventieForm.jsx";
import {
  createInterventie,
  deleteInterventie,
  fetchInterventii,
  fetchSisteme,
  updateInterventie,
} from "../api.js";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./InterventiiPage.module.css";

// Căutarea nu ține cont de majuscule și diacritice: „masina” găsește „mașină”
function simplifica(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export default function InterventiiPage() {
  const { user } = useAuth();
  const [interventii, setInterventii] = useState([]);
  const [sisteme, setSisteme] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyIds, setBusyIds] = useState([]);
  const [stare, setStare] = useState("toate");
  const [cautare, setCautare] = useState("");
  const [sistemId, setSistemId] = useState(null);
  const [confirmare, setConfirmare] = useState(null);
  const operatii = useRef(new Set());

  // Mesajul de confirmare dispare singur după câteva secunde
  useEffect(() => {
    if (!confirmare) return;
    const timer = setTimeout(() => setConfirmare(null), 3500);
    return () => clearTimeout(timer);
  }, [confirmare]);

  useEffect(() => {
    let ignore = false;
    
    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateInterventii, dateSisteme] = await Promise.all([
          fetchInterventii(),
          fetchSisteme(),
        ]);
        if (!ignore) {
          setInterventii(dateInterventii);
          setSisteme(dateSisteme);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    
    load();
    return () => { ignore = true; };
  }, []);

  async function handleAdd(interventie) {
    const creat = await createInterventie(interventie);
    setInterventii((prev) => [creat, ...prev]); // cele mai noi primele, ca la server
    reseteazaFiltre(); // altfel intervenția nouă ar putea rămâne ascunsă
    setConfirmare({ text: "Intervenția a fost adăugată." });
  }

  // Blocăm operațiile concurente asupra aceluiași card.
  async function modificaInterventie(id, sterge = false) {
    const interventie = interventii.find((i) => i.id === id);
    if (!interventie || operatii.current.has(id)) return;
    operatii.current.add(id);
    setBusyIds((prev) => [...prev, id]);
    setError(null);
    try {
      if (sterge) {
        await deleteInterventie(id);
        setInterventii((prev) => prev.filter((i) => i.id !== id));
        setConfirmare({ text: "Intervenția a fost ștearsă." });
      } else {
        const actualizat = await updateInterventie(id, { efectuata: !interventie.efectuata });
        setInterventii((prev) => prev.map((i) => i.id === id ? actualizat : i));
        setConfirmare({
          text: actualizat.efectuata ? "Marcată ca efectuată." : "Mutată înapoi în așteptare.",
        });
      }
    } catch (err) {
      setError(`Modificarea nu a fost salvată: ${err.message}`);
    } finally {
      operatii.current.delete(id);
      setBusyIds((prev) => prev.filter((busyId) => busyId !== id));
    }
  }

  function handleToggle(id) {
    return modificaInterventie(id);
  }

  function handleDelete(id) {
    return modificaInterventie(id, true);
  }

  function reseteazaFiltre() {
    setStare("toate");
    setCautare("");
    setSistemId(null);
  }

  const inAsteptare = interventii.filter((i) => !i.efectuata).length;
  const termen = simplifica(cautare.trim());
  const vizibile = interventii.filter((i) =>
    (stare === "toate" || i.efectuata === (stare === "efectuate")) &&
    (sistemId === null || i.sistem_id === sistemId) &&
    simplifica(`${i.titlu} ${i.descriere ?? ""} ${i.sistem_nume ?? ""}`).includes(termen)
  );
  const faraRezultate = interventii.length > 0 && vizibile.length === 0;

  return (
    <>
      <Bord nume={user.nume} interventii={interventii} sisteme={sisteme} loading={loading}
        sistemActiv={sistemId}
        onAlegeSistem={(id) => setSistemId((actual) => (actual === id ? null : id))}
        onAdauga={() => document.getElementById("interventie-titlu")?.focus()} />

      <div className={styles.grid}>
        <section className="panel">
          <h2 className={styles.listTitle}>Lista mea</h2>
          <p className={styles.summary}>{interventii.length} intervenții, dintre care {inAsteptare} în așteptare</p>
          {interventii.length > 0 && (
            <Filtre stare={stare} onStare={setStare} cautare={cautare} onCautare={setCautare}
              sistem={sisteme.find((s) => s.id === sistemId)} onStergeSistem={() => setSistemId(null)} />
          )}
          {loading && <p className="info" role="status" data-testid="loading">Se încarcă lista de intervenții...</p>}
          {error && <p className="error" role="alert" data-testid="error">{error}</p>}
          {faraRezultate && (
            <div className={styles.faraRezultate}>
              <p>Nicio intervenție nu se potrivește filtrelor alese.</p>
              <button type="button" className="btn-secondary" onClick={reseteazaFiltre}>Arată toate intervențiile</button>
            </div>
          )}
          {!loading && !faraRezultate && <InterventieList interventii={vizibile} onToggle={handleToggle} onDelete={handleDelete} busyIds={busyIds} />}
        </section>
        <section className={`panel ${styles.adauga}`}>
          <h2>Adaugă intervenție</h2>
          <InterventieForm sisteme={sisteme} onSubmit={handleAdd} disabled={loading} />
        </section>
      </div>

      <div className={styles.confirmare} role="status">
        {confirmare && <p><CheckCircle2 size={18} aria-hidden="true" />{confirmare.text}</p>}
      </div>
    </>
  );
}
