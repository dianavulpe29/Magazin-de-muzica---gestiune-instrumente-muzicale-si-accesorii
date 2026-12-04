import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  fetchProdusById,
  fetchCategorii,
  updateProdus,
  deleteProdus,
} from "../api";
import { DEPARTAMENTE } from "../constants";
import styles from "./ProdusDetaliuPage.module.css";

export default function ProdusDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produs, setProdus] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [eroare, setEroare] = useState("");
  const [succes, setSucces] = useState("");

  const [titlu, setTitlu] = useState("");
  const [departament, setDepartament] = useState(DEPARTAMENTE[0]);
  const [categorieId, setCategorieId] = useState("");
  const [inStoc, setInStoc] = useState(true);

  useEffect(() => {
    let activ = true;
    setLoading(true);
    setEroare("");

    Promise.all([fetchProdusById(id), fetchCategorii().catch(() => [])])
      .then(([data, cats]) => {
        if (!activ) return;
        setProdus(data);
        setCategorii(cats);
        setTitlu(data.titlu);
        setDepartament(data.departament);
        setCategorieId(data.categorie_id ? String(data.categorie_id) : "");
        setInStoc(data.inStoc);
      })
      .catch((err) => {
        if (activ) setEroare(err.message || "Produsul nu a fost găsit.");
      })
      .finally(() => {
        if (activ) setLoading(false);
      });

    return () => {
      activ = false;
    };
  }, [id]);

  async function handleSave(e) {
    e.preventDefault();
    if (titlu.trim().length < 2) {
      setEroare("Denumirea trebuie să conțină cel puțin 2 caractere.");
      return;
    }

    setSaving(true);
    setEroare("");
    setSucces("");
    try {
      const actualizat = await updateProdus(id, {
        titlu: titlu.trim(),
        departament,
        categorie_id: categorieId ? Number(categorieId) : null,
        inStoc,
      });
      setProdus(actualizat);
      setSucces("Modificările au fost salvate în baza de date.");
    } catch (err) {
      setEroare(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setEroare("");
    try {
      await deleteProdus(id);
      navigate("/produse");
    } catch (err) {
      setEroare(err.message);
    }
  }

  if (loading) {
    return (
      <section className={styles.panel}>
        <p>Se încarcă detaliile produsului...</p>
      </section>
    );
  }

  if (!produs) {
    return (
      <section className={styles.panel}>
        <h2 className={styles.title}>Produs negăsit</h2>
        <p className={styles.message}>{eroare || `Nu există produs cu ID ${id}.`}</p>
        <Link to="/produse" className={styles.backLink}>
          ← Înapoi la inventar
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.panel}>
      <Link to="/produse" className={styles.backLink}>
        ← Înapoi la inventar
      </Link>

      <h2 className={styles.title}>Editare produs #{produs.id}</h2>

      <form className={styles.editForm} onSubmit={handleSave}>
        <label className={styles.field}>
          <span>Denumire produs</span>
          <input
            type="text"
            className={styles.input}
            value={titlu}
            onChange={(e) => setTitlu(e.target.value)}
            disabled={saving}
          />
        </label>

        <label className={styles.field}>
          <span>Departament</span>
          <select
            className={styles.select}
            value={departament}
            onChange={(e) => setDepartament(e.target.value)}
            disabled={saving}
          >
            {DEPARTAMENTE.map((dep) => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span>Brand / Categorie</span>
          <select
            className={styles.select}
            value={categorieId}
            onChange={(e) => setCategorieId(e.target.value)}
            disabled={saving}
          >
            <option value="">Fără brand asociat</option>
            {categorii.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nume}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.checkboxField}>
          <input
            type="checkbox"
            checked={inStoc}
            onChange={(e) => setInStoc(e.target.checked)}
            disabled={saving}
          />
          <span>Produs disponibil în stoc</span>
        </label>

        {eroare && <p className={styles.error}>{eroare}</p>}
        {succes && <p className={styles.success}>{succes}</p>}

        <div className={styles.actions}>
          <button
            type="submit"
            className={`${styles.button} ${styles.primaryBtn}`}
            disabled={saving}
          >
            {saving ? "Se salvează..." : "Salvează modificările"}
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.deleteBtn}`}
            onClick={handleDelete}
            disabled={saving}
          >
            Șterge produsul
          </button>
        </div>
      </form>
    </section>
  );
}