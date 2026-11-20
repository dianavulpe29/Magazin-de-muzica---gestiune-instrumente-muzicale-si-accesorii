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
}