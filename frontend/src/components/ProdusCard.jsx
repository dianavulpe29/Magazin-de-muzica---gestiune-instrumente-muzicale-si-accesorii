const CLASE_DEPARTAMENT = {
  "Instrumente cu corzi": "badge-corzi",
  "Clape & Sintetizatoare": "badge-clape",
  "Accesorii & Audio": "badge-accesorii",
};

export default function ProdusCard({ produs, onToggle, onDelete }) {
  const badgeClass = CLASE_DEPARTAMENT[produs.departament] || "badge-corzi";

  return (
    <li
      className={!produs.inStoc ? "item-card done" : "item-card"}
      data-testid="item"
      data-id={produs.id}
    >
      <label className="task-main">
        <input
          type="checkbox"
          checked={produs.inStoc}
          onChange={() => onToggle(produs.id)}
          data-testid="item-toggle"
        />
        <div className="card-details">
          <h3 data-testid="item-title">{produs.titlu}</h3>
          <span className={`badge ${badgeClass}`}>{produs.departament}</span>
        </div>
      </label>

      <div className="card-actions">
        <span className="status">{produs.inStoc ? "În stoc" : "Indisponibil"}</span>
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