import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import InterventieForm from "../components/InterventieForm.jsx";
import Masina from "../components/Masina.jsx";
import { deleteInterventie, fetchInterventie, fetchSisteme, updateInterventie } from "../api.js";
import { ETICHETE_TIP } from "../constants.js";
import styles from "./InterventieDetaliuPage.module.css";

export default function InterventieDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interventie, setInterventie] = useState(null);
  const [sisteme, setSisteme] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);
  const [sterge, setSterge] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchInterventie(id), fetchSisteme()])
      .then(([dateInterventie, dateSisteme]) => {
        if (!ignore) {
          setInterventie(dateInterventie);
          setSisteme(dateSisteme);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateInterventie(interventie.id, modificari);
    setInterventie(actualizat);
    setError(null);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${interventie.titlu}”?`)) return;
    setSterge(true);
    try {
      await deleteInterventie(interventie.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(`Intervenția nu a fost ștearsă: ${err.message}`);
      setSterge(false);
    }
  }

  if (loading) {
    return <p className="info" role="status" data-testid="loading">Se încarcă intervenția...</p>;
  }

  if (error && !interventie) {
    return (
      <section className={`panel ${styles.detail}`}>
        <h2>Intervenție indisponibilă</h2>
        <p className="error" role="alert" data-testid="error">
          Intervenția nu a putut fi încărcată: {error}
        </p>
        <Link to="/" className={styles.back}>Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <div className={styles.pagina}>
      <section className={`panel ${styles.detail}`} data-testid="detail">
        <Link to="/" className={styles.back}><ArrowLeft size={17} aria-hidden="true" />Înapoi la listă</Link>

        {editare ? (
          <>
            <h2>Editează intervenția</h2>
            <InterventieForm
              sisteme={sisteme}
              initial={interventie}
              onSubmit={handleSave}
              submitLabel="Salvează"
              resetDupaSalvare={false}
              arataStatus
            />
            <button type="button" className={`btn-secondary ${styles.cancel}`} onClick={() => setEditare(false)}>
              Renunță
            </button>
          </>
        ) : (
          <>
            <h2 className={interventie.efectuata ? styles.done : undefined} data-testid="detail-title">
              {interventie.titlu}
            </h2>
            <dl className={styles.fields}>
              <dt>Tip</dt>
              <dd>
                <span className={`badge badge-${interventie.tip}`}>
                  {ETICHETE_TIP[interventie.tip] ?? interventie.tip}
                </span>
              </dd>
              <dt>Sistem</dt><dd>{interventie.sistem_nume ?? "Fără sistem"}</dd>
              <dt>Status</dt>
              <dd>
                <span className={interventie.efectuata ? "stare stare-efectuata" : "stare"}>
                  {interventie.efectuata ? "Efectuată" : "În așteptare"}
                </span>
              </dd>
              <dt>Descriere</dt>
              <dd>{interventie.descriere || "Nu a fost adăugată o descriere pentru această intervenție."}</dd>
              <dt>Adăugată la</dt><dd>{new Date(interventie.created_at).toLocaleString("ro-RO")}</dd>
              <dt>ID</dt><dd>{interventie.id}</dd>
            </dl>
            {error && <p className="error" role="alert" data-testid="error">{error}</p>}
            <div className={styles.actions}>
              <button type="button" className="btn" onClick={() => setEditare(true)}
                disabled={sterge} data-testid="detail-edit">
                Editează
              </button>
              <button type="button" className="btn-danger" onClick={handleDelete}
                disabled={sterge} data-testid="detail-delete">
                {sterge ? "Se șterge..." : "Șterge"}
              </button>
            </div>
          </>
        )}
      </section>
      <aside className={styles.plan}>
        <Masina puncte={interventie.sistem_nume
          ? [{ id: interventie.sistem_id, nume: interventie.sistem_nume, inAsteptare: interventie.efectuata ? 0 : 1 }]
          : []} />
        <p>{interventie.sistem_nume
          ? <>Intervenție {interventie.efectuata ? "efectuată" : "în așteptare"} la sistemul <strong>{interventie.sistem_nume}</strong>.</>
          : "Intervenția nu este legată de un sistem anume."}</p>
      </aside>
    </div>
  );
}
