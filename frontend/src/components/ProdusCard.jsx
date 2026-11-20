import { Link } from "react-router-dom";
import { CLASE_DEPARTAMENT } from "../constants.js";
import styles from "./ProdusCard.module.css";

export default function ProdusCard({ produs, onToggle, onDelete }) {
  const badgeClass = CLASE_DEPARTAMENT[produs.departament] || "badge-corzi";

  return (
    <li
      className={!produs.inStoc ? `${styles.card} ${styles.done}` : styles.card}
      data-testid="item"
      data-id={produs.id}
    >
      <div className={styles.main}>
        <input
          type="checkbox"
          checked={produs.inStoc}
          onChange={() => onToggle(produs.id)}
          aria-label={`Marchează ${produs.titlu}`}
          data-testid="item-toggle"
        />
        <div className={styles.details}>
          <Link
            to={`/produse/${produs.id}`}
            className={styles.title}
            data-testid="item-link"
          >
            {produs.titlu}
          </Link>
          <span className={`badge ${badgeClass}`}>{produs.departament}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <span className={styles.status}>
          {produs.inStoc ? "În stoc" : "Indisponibil"}
        </span>
        <button
          type="button"
          className="btn-danger"
          onClick={() => onDelete(produs.id)}
          aria-label={`Șterge ${produs.titlu}`}
          data-testid="item-delete"
        >
          Șterge
        </button>
      </div>
    </li>
  );
}