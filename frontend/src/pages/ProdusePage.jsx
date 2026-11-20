import { useEffect, useState } from "react";
import ProdusList from "../components/ProdusList.jsx";
import ProdusForm from "../components/ProdusForm.jsx";
import {
  createProdus,
  deleteProdus,
  fetchProduse,
  updateProdus,
} from "../api.js";
import styles from "./ProdusePage.module.css";

export default function ProdusePage() {
  const [produse, setProduse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const data = await fetchProduse();
        if (!ignore) setProduse(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(produsNou) {
    const creat = await createProdus(produsNou);
    setProduse((prev) => [...prev, creat]);
  }

  async function handleToggle(id) {
    const produs = produse.find((p) => p.id === id);
    if (!produs) return;

    try {
      const actualizat = await updateProdus(id, { inStoc: !produs.inStoc });
      setProduse((prev) => prev.map((p) => (p.id === id ? actualizat : p)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProdus(id);
      setProduse((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const active = produse.filter((p) => p.inStoc).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adaugă produs</h2>
        <ProdusForm onAdd={handleAdd} />
      </section>

      <section className="panel">
        <h2>Inventar produse</h2>
        <p className={styles.summary}>
          {produse.length} produse în evidență, dintre care {active} în stoc
        </p>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă produsele...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            Nu am putut procesa cererea: {error}. Rulează <code>npm run api</code>?
          </p>
        )}

        {!loading && (
          <ProdusList
            produse={produse}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}