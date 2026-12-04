import { useState } from "react";
import { DEPARTAMENTE } from "../constants";
import styles from "./ProdusForm.module.css";

export default function ProdusForm({ onAdd, categorii = [], disabled = false }) {
  const [titlu, setTitlu] = useState("");
  const [departament, setDepartament] = useState(DEPARTAMENTE[0]);
  const [categorieId, setCategorieId] = useState("");
  const [eroare, setEroare] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const curat = titlu.trim();

    if (curat.length < 2) {
      setEroare("Denumirea trebuie să conțină cel puțin 2 caractere.");
      return;
    }

    setEroare("");
    try {
      await onAdd({
        titlu: curat,
        departament,
        categorie_id: categorieId ? Number(categorieId) : null,
      });
      setTitlu("");
      setCategorieId("");
    } catch (err) {
      setEroare(err.message || "Nu am putut adăuga produsul.");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.heading}>Adaugă produs</h2>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="titlu-produs">
          Denumire produs
        </label>
        <input
          id="titlu-produs"
          type="text"
          className={styles.input}
          placeholder="Ex: Chitară Electrică Gibson Les Paul"
          value={titlu}
          disabled={disabled}
          onChange={(e) => {
            setTitlu(e.target.value);
            if (eroare) setEroare("");
          }}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="departament-produs">
          Departament
        </label>
        <select
          id="departament-produs"
          className={styles.select}
          value={departament}
          disabled={disabled}
          onChange={(e) => setDepartament(e.target.value)}
        >
          {DEPARTAMENTE.map((dep) => (
            <option key={dep} value={dep}>
              {dep}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="categorie-produs">
          Brand / Categorie
        </label>
        <select
          id="categorie-produs"
          className={styles.select}
          value={categorieId}
          disabled={disabled}
          onChange={(e) => setCategorieId(e.target.value)}
        >
          <option value="">Fără brand asociat</option>
          {categorii.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nume}
            </option>
          ))}
        </select>
      </div>

      {eroare && (
        <p className={styles.error} role="alert">
          {eroare}
        </p>
      )}

      <button type="submit" className={styles.button} disabled={disabled}>
        {disabled ? "Se salvează..." : "Adaugă produs"}
      </button>
    </form>
  );
}