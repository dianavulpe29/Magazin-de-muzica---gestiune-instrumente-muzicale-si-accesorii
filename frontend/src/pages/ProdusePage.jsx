import { useEffect, useState } from "react";
import {
  fetchProduse,
  fetchCategorii,
  createProdus,
  updateProdus,
  deleteProdus,
} from "../api";
import ProdusForm from "../components/ProdusForm";
import ProdusCard from "../components/ProdusCard";
import styles from "./ProdusePage.module.css";

export default function ProdusePage() {
  const [produse, setProduse] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [eroareApi, setEroareApi] = useState("");
  const [cautare, setCautare] = useState("");
  const [filtruCategorie, setFiltruCategorie] = useState("");

  useEffect(() => {
    fetchCategorii()
      .then(setCategorii)
      .catch(() => {});
  }, []);

  useEffect(() => {
    let activ = true;
    setLoading(true);
    setEroareApi("");

    fetchProduse({ q: cautare, categorieId: filtruCategorie })
      .then((data) => {
        if (activ) setProduse(data);
      })
      .catch((err) => {
        if (activ) {
          setEroareApi(
            `Nu am putut încărca produsele: ${err.message}. Verifică backend-ul și MariaDB.`
          );
        }
      })
      .finally(() => {
        if (activ) setLoading(false);
      });

    return () => {
      activ = false;
    };
  }, [cautare, filtruCategorie]);

  async function adaugaProdus(nouProdus) {
    setSubmitting(true);
    setEroareApi("");
    try {
      const creat = await createProdus(nouProdus);
      setProduse((prev) => [creat, ...prev]);
    } finally {
      setSubmitting(false);
    }
  }

  async function comutaStoc(id) {
    const tinta = produse.find((p) => p.id === id);
    if (!tinta) return;

    setEroareApi("");
    try {
      const actualizat = await updateProdus(id, { inStoc: !tinta.inStoc });
      setProduse((prev) =>
        prev.map((item) => (item.id === id ? actualizat : item))
      );
    } catch (err) {
      setEroareApi(`Nu am putut actualiza stocul: ${err.message}`);
    }
  }

  async function stergeProdus(id) {
    setEroareApi("");
    try {
      await deleteProdus(id);
      setProduse((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setEroareApi(`Nu am putut șterge produsul: ${err.message}`);
    }
  }

  const totalProduse = produse.length;
  const inStocCount = produse.filter((p) => p.inStoc).length;

  return (
    <div className={styles.layout}>
      <section className={styles.panel}>
        <ProdusForm
          onAdd={adaugaProdus}
          categorii={categorii}
          disabled={submitting}
        />
      </section>

      <section className={styles.panel}>
        <div className={styles.inventoryHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Inventar produse</h2>
            <p className={styles.summary}>
              {totalProduse}{" "}
              {totalProduse === 1 ? "produs în evidență" : "produse în evidență"}
              , dintre care {inStocCount} în stoc
            </p>
          </div>

          <div className={styles.filters}>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Caută după denumire..."
              value={cautare}
              onChange={(e) => setCautare(e.target.value)}
              aria-label="Caută produse"
            />
            <select
              className={styles.filterSelect}
              value={filtruCategorie}
              onChange={(e) => setFiltruCategorie(e.target.value)}
              aria-label="Filtrează după brand"
            >
              <option value="">Toate brandurile</option>
              {categorii.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nume}
                </option>
              ))}
            </select>
          </div>
        </div>

        {eroareApi && (
          <p className={styles.apiError} role="alert">
            {eroareApi}
          </p>
        )}

        {loading ? (
          <p className={styles.emptyState}>Se încarcă produsele din MariaDB...</p>
        ) : produse.length === 0 ? (
          <p className={styles.emptyState}>
            {cautare || filtruCategorie
              ? "Niciun produs nu corespunde filtrării."
              : "Nu există niciun produs în inventar."}
          </p>
        ) : (
          <div className={styles.list}>
            {produse.map((produs) => (
              <ProdusCard
                key={produs.id}
                produs={produs}
                onToggle={comutaStoc}
                onDelete={stergeProdus}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}