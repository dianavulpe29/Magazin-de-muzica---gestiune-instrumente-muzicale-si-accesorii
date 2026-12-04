import { Link } from "react-router-dom";
import styles from "./ProdusCard.module.css";

export default function ProdusCard({ produs, onToggle, onDelete }) {
  return (
    <article
      className={`${styles.card} ${!produs.inStoc ? styles.outOfStock : ""}`}
    >
      <div className={styles.info}>
        <div className={styles.badges}>
          <span className={styles.badge}>{produs.departament}</span>
          {produs.categorie && (
            <span className={styles.brandBadge}>{produs.categorie.nume}</span>
          )}
        </div>
        <h3 className={styles.title}>
          <Link to={`/produse/${produs.id}`} className={styles.titleLink}>
            {produs.titlu}
          </Link>
        </h3>
        <span
          className={`${styles.status} ${
            produs.inStoc ? styles.statusIn : styles.statusOut
          }`}
        >
          {produs.inStoc ? "● În stoc" : "○ Stoc epuizat"}
        </span>
      </div>

      <div className={styles.actions}>
        <Link
          to={`/produse/${produs.id}`}
          className={`${styles.actionBtn} ${styles.detailBtn}`}
        >
          Detalii / Editează
        </Link>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.toggleBtn}`}
          onClick={() => onToggle(produs.id)}
        >
          {produs.inStoc ? "Marchează epuizat" : "Readu în stoc"}
        </button>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => onDelete(produs.id)}
        >
          Șterge
        </button>
      </div>
    </article>
  );
}