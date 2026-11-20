import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProdus } from "../api.js";
import { CLASE_DEPARTAMENT } from "../constants.js";
import styles from "./ProdusDetaliuPage.module.css";

export default function ProdusDetaliuPage() {
  const { id } = useParams();
  const [produs, setProdus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetchProdus(id)
      .then((data) => {
        if (!ignore) {
          setProdus(data);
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

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile produsului...
      </p>
    );
  }

  if (error) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Produsul nu a putut fi încărcat: {error}
        </p>
        <Link to="/" className={styles.back}>
          &larr; Înapoi la inventar
        </Link>
      </section>
    );
  }

  const badgeClass = CLASE_DEPARTAMENT[produs.departament] || "badge-corzi";

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        &larr; Înapoi la inventar
      </Link>
      <h2
        className={!produs.inStoc ? styles.done : undefined}
        data-testid="detail-title"
      >
        {produs.titlu}
      </h2>
      <dl className={styles.fields}>
        <dt>Departament</dt>
        <dd>
          <span className={`badge ${badgeClass}`}>{produs.departament}</span>
        </dd>
        <dt>Disponibilitate</dt>
        <dd>{produs.inStoc ? "În stoc" : "Indisponibil momentan"}</dd>
        <dt>Cod Identificare (ID)</dt>
        <dd>#{produs.id}</dd>
      </dl>
    </section>
  );
}