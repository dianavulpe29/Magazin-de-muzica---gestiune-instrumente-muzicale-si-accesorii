import { useState } from "react";
import { DEPARTAMENTE } from "../constants.js";
import styles from "./ProdusForm.module.css";

const TITLU_MAX = 100;

export default function ProdusForm({ onAdd }) {
  const [titlu, setTitlu] = useState("");
  const [departament, setDepartament] = useState("Instrumente cu corzi");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Denumirea produsului este obligatorie.";
    if (t.length > TITLU_MAX) {
      return `Denumirea are maximum ${TITLU_MAX} de caractere.`;
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await onAdd({
        titlu: titlu.trim(),
        departament,
        inStoc: true,
      });
      setTitlu("");
      setDepartament("Instrumente cu corzi");
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Denumire produs
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Chitară Electrică Gibson Les Paul"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Departament
        <select
          value={departament}
          onChange={(e) => setDepartament(e.target.value)}
          data-testid="form-departament"
        >
          {DEPARTAMENTE.map((dep) => (
            <option key={dep} value={dep}>
              {dep}
            </option>
          ))}
        </select>
      </label>

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : "Adaugă produs"}
      </button>
    </form>
  );
}import { useState } from "react";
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